import pandas as pd
import numpy as np
import pickle
import os
import json
from sklearn.ensemble import IsolationForest, RandomForestClassifier
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, accuracy_score, precision_recall_fscore_support, confusion_matrix

os.makedirs('ml_models', exist_ok=True)

print("Loading synthetic_security_logs.csv for ML training...")
df = pd.read_csv('data/synthetic_security_logs.csv')

# Feature Engineering
df['timestamp'] = pd.to_datetime(df['timestamp'])
df['hour'] = df['timestamp'].dt.hour
df['is_weekend'] = df['timestamp'].dt.weekday.isin([5, 6]).astype(int)
df['total_bytes'] = df['bytes_sent'] + df['bytes_received']
df['bytes_ratio'] = df['bytes_sent'] / (df['bytes_received'] + 1.0)
df['is_privileged_port'] = (df['destination_port'] < 1024).astype(int)

# Categorical encodings
le_proto = LabelEncoder()
df['proto_enc'] = le_proto.fit_transform(df['protocol'].astype(str))

le_action = LabelEncoder()
df['action_enc'] = le_action.fit_transform(df['action'].astype(str))

le_login = LabelEncoder()
df['login_enc'] = le_login.fit_transform(df['login_status'].astype(str))

features = ['destination_port', 'bytes_sent', 'bytes_received', 'total_bytes', 'bytes_ratio', 'hour', 'proto_enc', 'action_enc', 'login_enc', 'is_privileged_port']

X = df[features]
y = df['attack_label']

scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# --- 1. Train Isolation Forest (Anomaly Detection) ---
print("Training Isolation Forest Anomaly Detection Model...")
iso_forest = IsolationForest(n_estimators=120, contamination=0.15, random_state=42)
iso_forest.fit(X_scaled)

with open('ml_models/anomaly_model.pkl', 'wb') as f:
    pickle.dump(iso_forest, f)

# --- 2. Train Random Forest Classifier (Threat Classification) ---
print("Training Random Forest Threat Classifier...")
X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.25, random_state=42, stratify=y)

rf_clf = RandomForestClassifier(n_estimators=100, max_depth=12, random_state=42)
rf_clf.fit(X_train, y_train)

y_pred = rf_clf.predict(X_test)
acc = accuracy_score(y_test, y_pred)
precision, recall, f1, _ = precision_recall_fscore_support(y_test, y_pred, average='weighted', zero_division=0)

labels_list = sorted(list(y.unique()))
cm = confusion_matrix(y_test, y_pred, labels=labels_list)

importances = dict(zip(features, [round(float(imp), 4) for imp in rf_clf.feature_importances_]))

eval_metrics = {
    'model_name': 'Random Forest Multi-Class Threat Classifier',
    'version': '2.4.0',
    'trained_at': '2026-11-17 14:00:00',
    'training_samples': len(X_train),
    'testing_samples': len(X_test),
    'accuracy': round(float(acc) * 100, 2),
    'precision': round(float(precision) * 100, 2),
    'recall': round(float(recall) * 100, 2),
    'f1_score': round(float(f1) * 100, 2),
    'labels': labels_list,
    'confusion_matrix': cm.tolist(),
    'feature_importance': importances
}

with open('ml_models/classification_model.pkl', 'wb') as f:
    pickle.dump(rf_clf, f)

pipeline_artifacts = {
    'scaler': scaler,
    'features': features,
    'le_proto': le_proto,
    'le_action': le_action,
    'le_login': le_login
}

with open('ml_models/preprocessing_pipeline.pkl', 'wb') as f:
    pickle.dump(pipeline_artifacts, f)

with open('ml_models/evaluation_metrics.json', 'w') as f:
    json.dump(eval_metrics, f, indent=2)

print(f"Random Forest Classifier trained successfully! Accuracy: {eval_metrics['accuracy']}%, F1: {eval_metrics['f1_score']}%")
print("All ML artifacts saved to ml_models/.")
