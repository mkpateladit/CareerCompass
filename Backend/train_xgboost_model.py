"""
train_xgboost_model.py

Trains an XGBoost classifier on the student_profiles.csv dataset.
Saves the model, label encoder, and feature columns for later inference.
"""

import pandas as pd
import numpy as np
import joblib
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, OrdinalEncoder
from sklearn.metrics import accuracy_score, classification_report
import xgboost as xgb

# ------------------------------
# 1. Load dataset
# ------------------------------
df = pd.read_csv("student_profiles.csv")

print("Dataset shape:", df.shape)
print("Target distribution:\n", df["top_branch"].value_counts())

# ------------------------------
# 2. Separate features and target
# ------------------------------
X = df.drop(columns=["top_branch"])
y = df["top_branch"]

# ------------------------------
# 3. Handle missing values
# ------------------------------
# Columns with possible missing: jee_adv_rank (empty string). Convert to NaN.
X["jee_adv_rank"] = pd.to_numeric(X["jee_adv_rank"], errors="coerce")

# For XGBoost, we can keep NaN; it will handle them internally.
# Optionally, we could fill with a sentinel like -1, but not necessary.

# ------------------------------
# 4. Encode categorical variables
# ------------------------------
# Identify categorical columns
cat_cols = ["stream", "caste", "income_group"]
# Interest columns are already binary (0/1), no encoding needed.
# Numeric columns: board_marks, gujcet_score, jee_mains_percentile, jee_adv_rank, neet_percentile.

# For tree-based models, ordinal encoding is fine for ordered categories.
# We'll use OrdinalEncoder for income_group (ordered) and stream (unordered but can be ordinal too),
# and for caste (unordered) we'll also use OrdinalEncoder, but careful: it may introduce false order.
# Alternatively, one-hot encoding could be used. We'll use OrdinalEncoder for simplicity,
# but note that for unordered categories, one-hot is usually better.
# We'll apply OrdinalEncoder to all categorical columns.

# Initialize encoders
encoders = {}
for col in cat_cols:
    enc = OrdinalEncoder(handle_unknown='use_encoded_value', unknown_value=-1)
    X[col] = enc.fit_transform(X[[col]]).astype(int)
    encoders[col] = enc

# Verify encoding
print("Encoded categorical columns:")
print(X[cat_cols].head())

# ------------------------------
# 5. Encode target variable
# ------------------------------
label_encoder = LabelEncoder()
y_encoded = label_encoder.fit_transform(y)
print("Target classes:", label_encoder.classes_)

# ------------------------------
# 6. Train/test split
# ------------------------------
X_train, X_test, y_train, y_test = train_test_split(
    X, y_encoded, test_size=0.2, random_state=42, stratify=y_encoded
)

print(f"Train size: {X_train.shape}, Test size: {X_test.shape}")

# ------------------------------
# 7. Train XGBoost classifier
# ------------------------------
# Convert data to DMatrix for faster training (optional)
dtrain = xgb.DMatrix(X_train, label=y_train)
dtest = xgb.DMatrix(X_test, label=y_test)

# Set parameters for multiclass classification
params = {
    'objective': 'multi:softprob',   # produces class probabilities
    'num_class': len(label_encoder.classes_),
    'max_depth': 6,
    'eta': 0.1,
    'subsample': 0.8,
    'colsample_bytree': 0.8,
    'eval_metric': 'mlogloss',
    'seed': 42
}

# Train with early stopping
evals = [(dtrain, 'train'), (dtest, 'eval')]
model = xgb.train(
    params,
    dtrain,
    num_boost_round=500,
    evals=evals,
    early_stopping_rounds=20,
    verbose_eval=50
)

# ------------------------------
# 8. Evaluate
# ------------------------------
y_pred_prob = model.predict(dtest)
y_pred = np.argmax(y_pred_prob, axis=1)

accuracy = accuracy_score(y_test, y_pred)
print(f"\nTest Accuracy: {accuracy:.4f}")
print("\nClassification Report:")
print(classification_report(y_test, y_pred, target_names=label_encoder.classes_))

# ------------------------------
# 9. Save model and encoders
# ------------------------------
# Save XGBoost model
model.save_model('xgboost_model.json')
print("Model saved as xgboost_model.json")

# Save label encoder
joblib.dump(label_encoder, 'label_encoder.pkl')
print("Label encoder saved as label_encoder.pkl")

# Save feature column names (for inference)
feature_columns = list(X.columns)
joblib.dump(feature_columns, 'feature_columns.pkl')
print("Feature columns saved as feature_columns.pkl")

# Save the categorical encoders
joblib.dump(encoders, 'categorical_encoders.pkl')
print("Categorical encoders saved as categorical_encoders.pkl")

# ------------------------------
# 10. (Optional) Feature importance
# ------------------------------
import matplotlib.pyplot as plt
xgb.plot_importance(model)
plt.title("XGBoost Feature Importance")
plt.tight_layout()
plt.savefig("feature_importance.png")
print("Feature importance plot saved as feature_importance.png")