# Django SSR Application

A Django application using Server-Side Rendering (SSR) for managing and displaying discounts. The application synchronizes data with the Web API using Celery tasks executed asynchronously and scheduled with django-celery-beat.

## Project Description

The SSR application enables:
- Displaying discount list on the main page
- Detailed discount views
- Automatic data synchronization with Web API
- Automatic cleanup of expired discounts
- Background task execution using Celery
- Task scheduling using Celery Beat

## Technologies

- **Django 5.2.7** - Web framework
- **PostgreSQL** - Database
- **Celery 5.5.3** - Asynchronous tasks
- **Redis** - Message broker and result backend for Celery
- **django-celery-beat 2.8.1** - Task scheduling
- **Gunicorn** - WSGI server for production
- **Nginx** - Reverse proxy and static file server
- **requests** - HTTP client for Web API communication
- **django-environ** - Environment variable management

## Architecture

The application consists of the following modules:

- **core_app** - Main application with models, views, and templates
- **sheduler_app** - Application containing Celery tasks
- **config** - Django configuration (settings, URLs, ASGI/WSGI)

## Features

### 1. Discount Synchronization (sync_discounts_from_api)
- Fetches discount data from Web API
- Updates or creates records in the database
- Runs daily at 3:00 AM (configurable in Celery Beat)
- Has fallback to mock data when API is unavailable

### 2. Expired Discount Cleanup (cleanup_expired_discounts)
- Removes discounts that have passed their expiration date
- Runs daily at midnight (configurable in Celery Beat)

### 3. Task Management
- Management command for manual task testing
- Support for synchronous and asynchronous modes

## Installation and Running

### Requirements
- Python 3.10+
- PostgreSQL 12+
- Redis (for Celery)

### Environment Configuration

1. Install dependencies:
```bash
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

2. Copy `.env.example` to `.env` and configure variables:
```env
# Django Configuration
DJANGO_SECRET_KEY=your-secret-key-here
DEBUG=True

# Database Configuration
POSTGRES_HOST=localhost
POSTGRES_PASSWORD=your_password

# External API Configuration
EXTERNAL_API_BASE_URL=http://localhost:3000/api
EXTERNAL_API_TIMEOUT=30

# Celery Configuration
CELERY_BROKER_URL=redis://localhost:6379/0
CELERY_RESULT_BACKEND=redis://localhost:6379/0
```

3. Run migrations:
```bash
python manage.py migrate
```

4. Create superuser (optional):
```bash
python manage.py createsuperuser
```

### Running the Application

#### Development Mode

1. Run the development server:
```bash
python manage.py runserver
```

2. Run Celery worker (in a separate terminal):
```bash
celery -A config.celery_app worker --loglevel=info
```

3. Run Celery Beat for scheduled tasks (in a separate terminal):
```bash
celery -A config.celery_app beat --loglevel=info
```

#### Production Mode

The application is ready for deployment with Docker:
```bash
docker-compose up -d
```

## Management Commands

### Testing Celery Tasks

```bash
# Run both tasks (sync and cleanup)
python manage.py test_tasks

# Run only synchronization
python manage.py test_tasks --task sync

# Run only cleanup
python manage.py test_tasks --task cleanup

# Run synchronously (direct execution)
python manage.py test_tasks --sync
```

## Task Scheduling (Celery Beat)

Tasks are configured in `config/settings.py`:

```python
CELERY_BEAT_SCHEDULE = {
    'sync-discounts-daily': {
        'task': 'sheduler_app.task.sync_discounts_from_api',
        'schedule': crontab(hour=3, minute=0),  # Daily at 3:00
    },
    'cleanup-expired-discounts': {
        'task': 'sheduler_app.task.cleanup_expired_discounts',
        'schedule': crontab(hour=0, minute=0),  # Daily at midnight
    },
}
```

## Project Structure

```
ssr-app/
├── config/
│   ├── settings.py          # Django configuration
│   ├── urls.py              # Main URL configuration
│   ├── celery_app.py        # Celery configuration
│   ├── wsgi.py              # WSGI entry point
│   └── asgi.py              # ASGI entry point
├── core_app/
│   ├── models.py            # Django models (Discount)
│   ├── views.py             # Django views
│   ├── urls.py              # URL routes
│   ├── templates/           # HTML templates
│   └── management/
│       └── commands/
│           └── test_tasks.py  # Management command for testing tasks
├── sheduler_app/
│   └── task.py              # Celery tasks
├── manage.py                # Django management script
├── requirements.txt         # Python dependencies
├── Dockerfile               # Docker configuration
└── docker-compose.yml       # Docker Compose configuration
```

## Endpoints

- `/discounts/` - List of active discounts (SSR)
- `/discounts-full/` - Full HTML page with active discounts and CSS
- `/discounts-preview/` - API endpoint for React integration (returns JSON)
- `/discounts.css` - Serves discounts CSS file for React integration
- `/discounts-scoped.css` - Serves scoped discounts CSS file for React integration
- `/admin/` - Django admin panel

## Environment Variables

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `DJANGO_SECRET_KEY` | Django secret key | - |
| `DEBUG` | Debug mode | `False` |
| `POSTGRES_HOST` | Database host | - |
| `POSTGRES_PORT` | Database port | `5432` |
| `POSTGRES_USER` | Database username | - |
| `POSTGRES_PASSWORD` | Database password | - |
| `POSTGRES_DB` | Database name | - |
| `EXTERNAL_API_BASE_URL` | Web API base URL | `http://localhost:3000/api` |
| `EXTERNAL_API_TIMEOUT` | API request timeout | `30` |
| `CELERY_BROKER_URL` | Celery broker URL (Redis) | `redis://localhost:6379/0` |
| `CELERY_RESULT_BACKEND` | Celery result backend | `redis://localhost:6379/0` |

## Docker

The application includes Docker configuration for easy deployment:

```bash
# Build and run
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

## Testing

```bash
# Run task tests
python manage.py test_tasks --sync

# Test in asynchronous mode
python manage.py test_tasks
```

## License

This project is licensed under the MIT License.
