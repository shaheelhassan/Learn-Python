# Databases - SQLAlchemy ORM
"""
SQLAlchemy is an Object Relational Mapper (ORM) that lets you interact with databases using Python classes.
pip install sqlalchemy
"""
from sqlalchemy import create_all, Column, Integer, String, create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

Base = declarative_base()

class Product(Base):
    __tablename__ = 'products'
    id = Column(Integer, primary_key=True)
    name = Column(String)
    price = Column(Integer)

# SQLite engine for demonstration
engine = create_engine('sqlite:///shop.db')
Base.metadata.create_all(engine)

Session = sessionmaker(bind=engine)
session = Session()

# Add Product
new_product = Product(name='Laptop', price=1200)
session.add(new_product)
session.commit()

# Query
products = session.query(Product).all()
for p in products:
    print(f"Product: {p.name} | Price: ${p.price}")

print("\nSQLAlchemy ORM: Mapped Class objects to Database rows.")
