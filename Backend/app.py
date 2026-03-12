"""
app.py
Flask API for CareerCompass ML model prediction.
Expects POST requests with JSON containing student profile fields.
Returns the predicted top academic branch.
"""

import os
import joblib
import pandas as pd
import numpy as np
import xgboost as xgb
from flask import Flask, request, jsonify
from flask_cors import CORS

# ------------------------------------------------------------------
#  Configuration
# ------------------------------------------------------------------
MODEL_DIR = "models"  # folder where all model artifacts are stored

app = Flask(__name__)
CORS(app)  # enable CORS for all routes

# ------------------------------------------------------------------
#  Load model artifacts at startup
# ------------------------------------------------------------------
print("Loading model artifacts...")
model_path = os.path.join(MODEL_DIR, "xgboost_model.json")
label_encoder_path = os.path.join(MODEL_DIR, "label_encoder.pkl")
feature_columns_path = os.path.join(MODEL_DIR, "feature_columns.pkl")
cat_encoders_path = os.path.join(MODEL_DIR, "categorical_encoders.pkl")

# Load XGBoost model
model = xgb.Booster()
model.load_model(model_path)

# Load label encoder
label_encoder = joblib.load(label_encoder_path)

# Load feature column names (order is critical)
feature_columns = joblib.load(feature_columns_path)

# Load categorical encoders (dictionary)
cat_encoders = joblib.load(cat_encoders_path)

print("Model and encoders loaded successfully.")
print("Expected feature columns:", feature_columns)

# ------------------------------------------------------------------
#  Helper: Preprocess incoming JSON to match training data
# ------------------------------------------------------------------
def preprocess_input(data):
    """
    Convert the incoming JSON dictionary into a DataFrame with the
    exact same column order and encoding used during training.
    """
    # Create a DataFrame with a single row
    df = pd.DataFrame([data])

    # Ensure all required columns are present (fill missing with defaults)
    for col in feature_columns:
        if col not in df.columns:
            # If column is numeric, set to 0; if categorical, set to unknown placeholder
            if col in cat_encoders:
                # For categorical columns, we'll let the encoder handle unknown later
                df[col] = "Unknown"
            else:
                df[col] = 0

    # Apply ordinal encoding to categorical columns
    for col, encoder in cat_encoders.items():
        if col in df.columns:
            # Handle unknown categories: encoder was created with handle_unknown='use_encoded_value', unknown_value=-1
            # So if a new category appears, it will be encoded as -1 (which XGBoost can treat as missing)
            df[col] = encoder.transform(df[[col]]).astype(int)

    # Ensure numeric columns are float/int (some may be strings from JSON)
    numeric_cols = [c for c in feature_columns if c not in cat_encoders]
    for col in numeric_cols:
        df[col] = pd.to_numeric(df[col], errors='coerce').fillna(0)

    # Reorder columns to match training order
    df = df[feature_columns]

    return df

# ------------------------------------------------------------------
#  Routes
# ------------------------------------------------------------------
@app.route('/')
def home():
    return "CareerCompass ML Prediction API is running."

@app.route('/predict', methods=['POST'])
def predict():
    """
    Expects JSON with the following fields (example):
    {
        "stream": "PCM",
        "board_marks": 89.5,
        "gujcet_score": 98,
        "jee_mains_percentile": 95.2,
        "jee_adv_rank": 5000,
        "neet_percentile": 0,
        "caste": "General",
        "income_group": "3L-8L",
        "interest_Technology": 1,
        "interest_Coding": 1,
        ... (all 20 interest flags)
    }
    Note: Interests must be sent as binary flags with the exact column names used in training.
    """
    try:
        # Get JSON data
        data = request.get_json()
        if not data:
            return jsonify({"error": "No JSON data provided"}), 400

        # Preprocess
        df = preprocess_input(data)

        # Convert to DMatrix
        dmatrix = xgb.DMatrix(df)

        # Predict
        proba = model.predict(dmatrix)          # shape (1, n_classes)
        pred_idx = int(np.argmax(proba, axis=1)[0])

        # Decode to branch name
        predicted_branch = label_encoder.inverse_transform([pred_idx])[0]

        # Optionally include probabilities
        prob_dict = {
            label_encoder.classes_[i]: float(proba[0][i])
            for i in range(len(label_encoder.classes_))
        }

        return jsonify({
            "recommended_branch": predicted_branch,
            "probabilities": prob_dict
        })

    except Exception as e:
        # Log the error (in production use proper logging)
        print("Prediction error:", str(e))
        return jsonify({"error": "Internal server error", "details": str(e)}), 500

# ------------------------------------------------------------------
#  Run the app
# ------------------------------------------------------------------
if __name__ == '__main__':
    # For development only. Use a production WSGI server (gunicorn, waitress) in production.
    app.run(host='0.0.0.0', port=5000, debug=True)