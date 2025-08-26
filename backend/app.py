# from flask import Flask, request, jsonify
# from flask_mail import Mail, Message
# from flask_cors import CORS

# app = Flask(__name__)
# CORS(app)

# # === Email Config ===
# app.config['MAIL_SERVER'] = 'smtp.gmail.com'
# app.config['MAIL_PORT'] = 587
# app.config['MAIL_USE_TLS'] = True
# app.config['MAIL_USERNAME'] = 'rbhargavi780@gmail.com'         # ✅ Replace with your Gmail
# app.config['MAIL_PASSWORD'] = 'uctp vgto ysah nckn'            # ✅ Use Gmail App Password

# mail = Mail(app)

# @app.route('/send-message', methods=['POST'])
# def send_message():
#     data = request.get_json()
#     name = data.get('name')
#     email = data.get('email')
#     message_text = data.get('message')

#     try:
#         msg = Message(subject=f"Message from {name}",
#                       sender=app.config['MAIL_USERNAME'],
#                       recipients=['rbhargavi780@gmail.com'],  # ✅ Replace with recipient email
#                       body=f"From: {name} <{email}>\n\n{message_text}")
#         mail.send(msg)
#         return jsonify({'success': True, 'message': 'Email sent successfully!'})
#     except Exception as e:
#         return jsonify({'success': False, 'message': str(e)}), 500

# if __name__ == '__main__':
#     app.run(debug=True)

import os
import json
from flask import Flask, request, jsonify
from flask_mail import Mail, Message
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# === Email Config ===
app.config['MAIL_SERVER'] = 'smtp.gmail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = 'rbhargavi780@gmail.com'         # ✅ Replace with your Gmail
app.config['MAIL_PASSWORD'] = 'uctp vgto ysah nckn'   
mail = Mail(app)

# === Save users in JSON ===
USERS_FILE = 'users.json'

def load_users():
    if not os.path.exists(USERS_FILE):
        with open(USERS_FILE, 'w') as f:
            json.dump([], f)
    with open(USERS_FILE, 'r') as f:
        return json.load(f)

def save_users(users):
    with open(USERS_FILE, 'w') as f:
        json.dump(users, f, indent=2)

@app.route('/signup', methods=['POST'])
def signup():
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')

    users = load_users()
    if any(u['email'] == email for u in users):
        return jsonify({'success': False, 'message': 'Email already registered!'}), 400

    users.append({'name': name, 'email': email, 'password': password})
    save_users(users)
    return jsonify({'success': True, 'message': 'Signup successful!'})

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    users = load_users()
    user = next((u for u in users if u['email'] == email and u['password'] == password), None)
    if user:
        return jsonify({'success': True, 'message': f'Welcome back, {user["name"]}!'})
    return jsonify({'success': False, 'message': 'Invalid credentials'}), 401

@app.route('/send-message', methods=['POST'])
def send_message():
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    message_text = data.get('message')

    try:
        msg = Message(subject=f"Message from {name}",
                      sender=app.config['MAIL_USERNAME'],
                      recipients=[app.config['rbhargavi780@gmail.com']],
                      body=f"From: {name} <{email}>\n\n{message_text}")
        mail.send(msg)
        return jsonify({'success': True, 'message': 'Email sent successfully!'})
    except Exception as e:
        return jsonify({'success': False, 'message': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)

