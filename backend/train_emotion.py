# train_emotion.py
import os
import pandas as pd
import joblib
import re
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.preprocessing import LabelEncoder
from sklearn.linear_model import LogisticRegression

CSV_PATH = 'emotion_dataset.csv'  # Path to your dataset
MODEL_DIR = os.path.join('feedback', 'ml_models')
os.makedirs(MODEL_DIR, exist_ok=True)

def clean_text(s):
    s = str(s).lower()
    s = re.sub(r'http\S+', '', s)
    s = re.sub(r'[^a-z0-9\s]', ' ', s)
    s = re.sub(r'\s+', ' ', s).strip()
    return s

def train_emotion_model():
    # 1. Load dataset
    df = pd.read_csv(CSV_PATH)
    df['text'] = df['text'].apply(clean_text)

    # 2. Encode labels
    label_encoder = LabelEncoder()
    y = label_encoder.fit_transform(df['Emotion'])

    # 3. Vectorize text
    vectorizer = TfidfVectorizer()
    X = vectorizer.fit_transform(df['text'])

    # 4. Train model
    model = LogisticRegression(max_iter=1000)
    model.fit(X, y)

    # 5. Save model + vectorizer + label encoder
    joblib.dump(model, os.path.join(MODEL_DIR, 'emotion_model.pkl'))
    joblib.dump(vectorizer, os.path.join(MODEL_DIR, 'vectorizer.pkl'))
    joblib.dump(label_encoder, os.path.join(MODEL_DIR, 'label_encoder.pkl'))

    print("✅ Model trained and saved!")

# Run this only once to generate .pkl files
if __name__ == "__main__":
    train_emotion_model()
