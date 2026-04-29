import os
from flask import Blueprint, request, current_app, jsonify, send_from_directory
from werkzeug.utils import secure_filename
from backend.models import Jewellery
from backend.extensions import db

jewellery_bp = Blueprint('jewellery', __name__, url_prefix='/jewellery')

ALLOWED_EXT = {'png', 'jpg', 'jpeg', 'webp'}

def allowed(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXT


@jewellery_bp.route('/', methods=['GET'])
def list_jewellery():
    q = request.args.get('q', '')
    category = request.args.get('category')
    page = int(request.args.get('page', 1))
    per_page = int(request.args.get('per_page', 12))

    query = Jewellery.query
    if q:
        query = query.filter(Jewellery.name.ilike(f"%{q}%"))
    if category:
        query = query.filter_by(category=category)

    pagination = query.order_by(Jewellery.created_at.desc()).paginate(page=page, per_page=per_page, error_out=False)
    items = [p.to_dict() for p in pagination.items]
    return jsonify({
        'items': items,
        'page': page,
        'total': pagination.total,
        'pages': pagination.pages
    })


@jewellery_bp.route('/<int:item_id>', methods=['GET'])
def get_jewellery(item_id):
    item = Jewellery.query.get_or_404(item_id)
    return jsonify(item.to_dict())


@jewellery_bp.route('/', methods=['POST'])
def create_jewellery():
    data = request.form
    name = data.get('name')
    weight = data.get('weight')
    category = data.get('category')
    description = data.get('description')
    file = request.files.get('image')

    if not name:
        return jsonify({'error': 'Name required'}), 400

    image_url = None
    if file and allowed(file.filename):
        filename = secure_filename(file.filename)
        upload_folder = current_app.config['UPLOAD_FOLDER']
        os.makedirs(upload_folder, exist_ok=True)
        path = os.path.join(upload_folder, filename)
        file.save(path)
        image_url = f"/uploads/{filename}"

    item = Jewellery(name=name, weight=weight, category=category, description=description, image_url=image_url)
    db.session.add(item)
    db.session.commit()
    return jsonify(item.to_dict()), 201


@jewellery_bp.route('/<int:item_id>', methods=['PUT'])
def update_jewellery(item_id):
    item = Jewellery.query.get_or_404(item_id)
    data = request.form
    item.name = data.get('name', item.name)
    item.weight = data.get('weight', item.weight)
    item.category = data.get('category', item.category)
    item.description = data.get('description', item.description)

    file = request.files.get('image')
    if file and allowed(file.filename):
        filename = secure_filename(file.filename)
        upload_folder = current_app.config['UPLOAD_FOLDER']
        os.makedirs(upload_folder, exist_ok=True)
        path = os.path.join(upload_folder, filename)
        file.save(path)
        item.image_url = f"/uploads/{filename}"

    db.session.commit()
    return jsonify(item.to_dict())


@jewellery_bp.route('/<int:item_id>', methods=['DELETE'])
def delete_jewellery(item_id):
    item = Jewellery.query.get_or_404(item_id)
    db.session.delete(item)
    db.session.commit()
    return jsonify({'status': 'deleted'})


@jewellery_bp.route('/uploads/<path:filename>')
def uploaded_file(filename):
    upload_folder = current_app.config['UPLOAD_FOLDER']
    return send_from_directory(upload_folder, filename)
