class Student:

    self.name = ""
    self.lastName = ""
    self.age = 0
    self.id = 0

    def __init__(self, name, lastName, age, id):
        self.name = name
        self.lastName = lastName
        self.age = age
        self.id = id

    def hello (self):
        return "Hello World {}".format(self.name)

    def __str__(self):
        return f"{self.name} - {self.lastName} - {self.age} - {self.id}"

    def get_name(self):
        return self.name

    def get_lastName(self):
        return self.lastName

    def get_age(self):
        return self.age

    def get_id(self):
        return self.id