from sqlalchemy.orm import Session
from .models import Task
from .schemas import TaskCreate, TaskUpdate

def get_tasks(db: Session, status: str | None = None):
    query = db.query(Task)

    if status == "completed":
        query = query.filter(Task.is_completed == True)
    elif status == "active":
        query = query.filter(Task.is_completed == False)

    return query.order_by(Task.created_at.desc()).all()

def create_task(db: Session, task: TaskCreate):
    db_task = Task(
        title=task.title,
        description=task.description,
        is_completed=False
    )
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

def update_task(db: Session, task_id: int, task: TaskUpdate):
    db_task = db.query(Task).filter(Task.id == task_id).first()
    if not db_task:
        return None

    db_task.title = task.title
    db_task.description = task.description
    db_task.is_completed = task.is_completed
    db.commit()
    db.refresh(db_task)
    return db_task

def toggle_task(db: Session, task_id: int):
    db_task = db.query(Task).filter(Task.id == task_id).first()
    if not db_task:
        return None

    db_task.is_completed = not db_task.is_completed
    db.commit()
    db.refresh(db_task)
    return db_task

def delete_task(db: Session, task_id: int):
    db_task = db.query(Task).filter(Task.id == task_id).first()
    if not db_task:
        return False

    db.delete(db_task)
    db.commit()
    return True