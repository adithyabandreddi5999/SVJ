import os
from flask import Flask, send_from_directory
from dotenv import load_dotenv

load_dotenv()

from backend.config import Config
from backend.extensions import db, cors

def create_app():
    app = Flask(__name__, static_folder=None)
    app.config.from_object(Config)

    # Ensure upload folder exists
    os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

    db.init_app(app)
    cors.init_app(
        app,
        resources={r"/*": {"origins": app.config['CORS_ORIGINS']}},
        supports_credentials=True
    )

    from backend.blueprints.jewellery.routes import jewellery_bp
    from backend.blueprints.admin.routes import admin_bp
    from backend.blueprints.slides.routes import slides_bp

    app.register_blueprint(jewellery_bp)
    app.register_blueprint(admin_bp)
    app.register_blueprint(slides_bp)

    @app.route('/')
    def index():
        return {"status": "SVJ backend running"}

    @app.route('/uploads/<path:filename>')
    def uploaded_files(filename):
        return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

    return app


if __name__ == '__main__':
    app = create_app()
    with app.app_context():
        db.create_all()
        # create default admin if not exists
        from backend.models import Admin, Slide
        username = os.environ.get('ADMIN_USER', 'admin')
        password = os.environ.get('ADMIN_PASS', 'adminpass')
        if not Admin.query.filter_by(username=username).first():
            a = Admin(username=username)
            a.set_password(password)
            db.session.add(a)
            db.session.commit()
            print('Created default admin:', username)

        if Slide.query.count() == 0:
            demo_slides = [
                Slide(title='Premium Bridal Collection', image_url='/logo.jpg', sort_order=1, is_active=True),
                Slide(title='Silver Heritage Works', image_url='/logo.jpg', sort_order=2, is_active=True),
                Slide(title='Custom Jewellery Delivered', image_url='/logo.jpg', sort_order=3, is_active=True),
            ]
            db.session.add_all(demo_slides)
            db.session.commit()
            print('Seeded demo slides')

    port = int(os.environ.get('PORT', '5000'))
    debug = os.environ.get('FLASK_DEBUG', 'false').lower() == 'true'
    app.run(host='0.0.0.0', port=port, debug=debug)
