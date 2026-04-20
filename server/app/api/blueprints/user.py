from flask import Blueprint, request, jsonify
from flask_cors import cross_origin
from app import db
from app.api.models.user import User
from werkzeug.security import generate_password_hash, check_password_hash
import uuid

user_blueprint = Blueprint('user', __name__)

@user_blueprint.route('/api/users/register', methods=['POST'])
@cross_origin()
def register():
    data = request.get_json()
    username = data.get('username')
    email = data.get('email')
    password = data.get('password')
    if not username or not email or not password:
        return jsonify({'error': 'Missing fields'}), 400
    if User.query.filter((User.username == username) | (User.email == email)).first():
        return jsonify({'error': 'User already exists'}), 400
    user = User(username=username, email=email)
    user.set_password(password)
    db.session.add(user)
    db.session.commit()
    return jsonify({'message': 'User registered successfully'}), 201

@user_blueprint.route('/api/users/login', methods=['POST'])
@cross_origin()
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    user = User.query.filter_by(username=username).first()
    if user and user.check_password(password):
        # Simulación de token simple
        token = str(uuid.uuid4())
        return jsonify({'token': token, 'user': user.to_json()}), 200
    return jsonify({'error': 'Invalid credentials'}), 401

@user_blueprint.route('/api/users/forgot-password', methods=['POST'])
@cross_origin()
def forgot_password():
    data = request.get_json()
    email = data.get('email')
    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({'error': 'Email not found'}), 404
    # Simulación: imprimir token de reseteo en consola
    reset_token = str(uuid.uuid4())
    print(f"Reset token for {email}: {reset_token}")
    return jsonify({'message': 'Password reset instructions sent to email (simulado)', 'reset_token': reset_token}), 200

@user_blueprint.route('/api/users/reset-password', methods=['POST'])
@cross_origin()
def reset_password():
    data = request.get_json()
    email = data.get('email')
    new_password = data.get('new_password')
    reset_token = data.get('reset_token')
    # En producción, validar el token correctamente
    if not email or not new_password or not reset_token:
        return jsonify({'error': 'Missing fields'}), 400
    user = User.query.filter_by(email=email).first()
    if not user:
        return jsonify({'error': 'User not found'}), 404
    user.set_password(new_password)
    db.session.commit()
    return jsonify({'message': 'Password reset successful'}), 200
