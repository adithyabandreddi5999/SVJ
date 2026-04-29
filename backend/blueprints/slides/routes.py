import os
from functools import wraps

from flask import Blueprint, request, current_app, jsonify, session
from werkzeug.utils import secure_filename

from backend.extensions import db
from backend.models import Slide

slides_bp = Blueprint('slides', __name__, url_prefix='/slides')

ALLOWED_EXT = {'png', 'jpg', 'jpeg', 'webp'}


def allowed(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXT


def admin_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        if 'admin_id' not in session:
            return jsonify({'error': 'login required'}), 401
        return f(*args, **kwargs)
    return decorated


@slides_bp.route('/', methods=['GET'])
def list_slides():
    slides = Slide.query.filter_by(is_active=True).order_by(Slide.sort_order.asc(), Slide.created_at.desc()).all()
    return jsonify([s.to_dict() for s in slides])


@slides_bp.route('/', methods=['POST'])
@admin_required
def create_slide():
    title = request.form.get('title')
    sort_order = int(request.form.get('sort_order', 0))
    is_active = request.form.get('is_active', 'true').lower() != 'false'
    file = request.files.get('image')

    if not title:
        return jsonify({'error': 'title required'}), 400
    if not file or not allowed(file.filename):
        return jsonify({'error': 'valid image required'}), 400

    filename = secure_filename(file.filename)
    upload_folder = current_app.config['UPLOAD_FOLDER']
    os.makedirs(upload_folder, exist_ok=True)
    file.save(os.path.join(upload_folder, filename))

    slide = Slide(title=title, image_url=f'/uploads/{filename}', sort_order=sort_order, is_active=is_active)
    db.session.add(slide)
    db.session.commit()
    return jsonify(slide.to_dict()), 201


@slides_bp.route('/<int:slide_id>', methods=['PUT'])
@admin_required
def update_slide(slide_id):
    slide = Slide.query.get_or_404(slide_id)
    slide.title = request.form.get('title', slide.title)
    if request.form.get('sort_order') is not None:
        slide.sort_order = int(request.form.get('sort_order', slide.sort_order))
    if request.form.get('is_active') is not None:
        slide.is_active = request.form.get('is_active', 'true').lower() != 'false'

    file = request.files.get('image')
    if file and allowed(file.filename):
        filename = secure_filename(file.filename)
        upload_folder = current_app.config['UPLOAD_FOLDER']
        os.makedirs(upload_folder, exist_ok=True)
        file.save(os.path.join(upload_folder, filename))
        slide.image_url = f'/uploads/{filename}'

    db.session.commit()
    return jsonify(slide.to_dict())


@slides_bp.route('/<int:slide_id>', methods=['DELETE'])
@admin_required
def delete_slide(slide_id):
    slide = Slide.query.get_or_404(slide_id)
    db.session.delete(slide)
    db.session.commit()
    return jsonify({'status': 'deleted'})
