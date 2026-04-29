from flask import Blueprint, request, session, jsonify, current_app
from backend.models import Admin, Jewellery
from backend.extensions import db

admin_bp = Blueprint('admin', __name__, url_prefix='/api/admin')


@admin_bp.route('/login', methods=['POST'])
def login():
    data = request.json or {}
    username = data.get('username')
    password = data.get('password')
    if not username or not password:
        return jsonify({'error': 'username and password required'}), 400

    admin = Admin.query.filter_by(username=username).first()
    if not admin or not admin.check_password(password):
        return jsonify({'error': 'invalid credentials'}), 401

    session['admin_id'] = admin.id
    return jsonify({'status': 'ok', 'username': admin.username})


@admin_bp.route('/logout', methods=['POST'])
def logout():
    session.pop('admin_id', None)
    return jsonify({'status': 'logged out'})


def admin_required(f):
    from functools import wraps

    @wraps(f)
    def decorated(*args, **kwargs):
        if 'admin_id' not in session:
            return jsonify({'error': 'login required'}), 401
        return f(*args, **kwargs)

    return decorated


@admin_bp.route('/stats')
@admin_required
def stats():
    total = Jewellery.query.count()
    recent = Jewellery.query.order_by(Jewellery.created_at.desc()).limit(5).all()
    return jsonify({'total': total, 'recent': [r.to_dict() for r in recent]})
