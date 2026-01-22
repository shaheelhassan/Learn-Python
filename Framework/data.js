const pythonData = [
    {
        "name": "Fundamental Concepts",
        "slug": "01_Basics",
        "items": [
            {
                "title": "Intro",
                "filename": "01_Intro.py",
                "description": "Python is a popular programming language. It was created by Guido van Rossum, and released in 1991.",
                "code": "# Python Introduction\n\"\"\"\nPython is a popular programming language. It was created by Guido van Rossum, and released in 1991.\n\nIt is used for:\n- Web development (server-side)\n- Software development\n- Mathematics\n- System scripting\n- Data Science / Machine Learning\n\"\"\"\n\nprint(\"Hello, World!\")\n\n# Check the Python version in terminal:\n# python --version\n"
            },
            {
                "title": "Syntax",
                "filename": "03_Syntax.py",
                "description": "Python syntax can be executed by writing directly in the Command Line, ",
                "code": "# Python Syntax\n\"\"\"\nPython syntax can be executed by writing directly in the Command Line, \nor by creating a python file on the server, using the .py file extension, \nand running it in the Command Line.\n\"\"\"\n\n# Indentation\n# Python uses indentation to indicate a block of code.\nif 5 > 2:\n    print(\"Five is greater than two!\")\n\n# This would cause an error:\n# if 5 > 2:\n# print(\"Five is greater than two!\")\n\n# Comments \n# Python has commenting capability for the purpose of in-code documentation.\n# This is a comment.\nprint(\"Hello, World!\")\n"
            },
            {
                "title": "Variables",
                "filename": "06_Variables.py",
                "description": "Variables are containers for storing data values.",
                "code": "# Python Variables\n\"\"\"\nVariables are containers for storing data values.\nPython has no command for declaring a variable.\nA variable is created the moment you first assign a value to it.\n\"\"\"\n\nx = 5\ny = \"John\"\nprint(x)\nprint(y)\n\n# Casting\nx = str(3)    # x will be '3'\ny = int(3)    # y will be 3\nz = float(3)  # z will be 3.0\n\n# Get the Type\nprint(type(x))\nprint(type(y))\n\n# Case-Sensitive\na = 4\nA = \"Sally\"\n# A will not overwrite a\n\n# Variable Names\nmyvar = \"John\"\nmy_var = \"John\"\n_my_var = \"John\"\nmyVar = \"John\"\nMYVAR = \"John\"\nmyvar2 = \"John\"\n\n# Multi Words Variable Names\n# Camel Case: myVariableName = \"John\"\n# Pascal Case: MyVariableName = \"John\"\n# Snake Case: my_variable_name = \"John\"\n\n# Many Values to Multiple Variables\nx, y, z = \"Orange\", \"Banana\", \"Cherry\"\nprint(x)\nprint(y)\nprint(z)\n\n# One Value to Multiple Variables\nx = y = z = \"Orange\"\n\n# Unpack a Collection\nfruits = [\"apple\", \"banana\", \"cherry\"]\nx, y, z = fruits\n\n# Global Variables\nx = \"awesome\"\n\ndef myfunc():\n  print(\"Python is \" + x)\n\nmyfunc()\n\n# The global Keyword\ndef myfunc2():\n  global g\n  g = \"fantastic\"\n\nmyfunc2()\nprint(\"Python is \" + g)\n"
            },
            {
                "title": "Data Types",
                "filename": "07_Data_Types.py",
                "description": "In programming, data type is an important concept.",
                "code": "# Python Data Types\n\"\"\"\nIn programming, data type is an important concept.\nVariables can store data of different types, and different types can do different things.\n\"\"\"\n\n# Built-in Data Types\nx = \"Hello World\"                               # str\nx = 20                                          # int\nx = 20.5                                        # float\nx = 1j                                          # complex\nx = [\"apple\", \"banana\", \"cherry\"]               # list\nx = (\"apple\", \"banana\", \"cherry\")               # tuple\nx = range(6)                                    # range\nx = {\"name\" : \"John\", \"age\" : 36}                # dict\nx = {\"apple\", \"banana\", \"cherry\"}               # set\nx = frozenset({\"apple\", \"banana\", \"cherry\"})    # frozenset\nx = True                                        # bool\nx = b\"Hello\"                                    # bytes\nx = bytearray(5)                                # bytearray\nx = memoryview(bytes(5))                        # memoryview\nx = None                                        # NoneType\n\n# Setting the Specific Data Type\nx = str(\"Hello World\")\nx = int(20)\nx = float(20.5)\nx = complex(1j)\nx = list((\"apple\", \"banana\", \"cherry\"))\nx = tuple((\"apple\", \"banana\", \"cherry\"))\nx = range(6)\nx = dict(name=\"John\", age=36)\nx = set((\"apple\", \"banana\", \"cherry\"))\nx = frozenset((\"apple\", \"banana\", \"cherry\"))\nx = bool(5)\nx = bytes(5)\nx = bytearray(5)\nx = memoryview(bytes(5))\n"
            },
            {
                "title": "Strings",
                "filename": "10_Strings.py",
                "description": "Strings in python are surrounded by either single quotation marks, or double quotation marks.",
                "code": "# Python Strings\n\"\"\"\nStrings in python are surrounded by either single quotation marks, or double quotation marks.\n'hello' is the same as \"hello\".\n\"\"\"\n\nprint(\"Hello\")\nprint('Hello')\n\n# Multiline Strings\na = \"\"\"Lorem ipsum dolor sit amet,\nconsectetur adipiscing elit,\nsed do eiusmod tempor incididunt\nut labore et dolore magna aliqua.\"\"\"\nprint(a)\n\n# Strings are Arrays\na = \"Hello, World!\"\nprint(a[1])\n\n# Looping Through a String\nfor x in \"banana\":\n  print(x)\n\n# String Length\nprint(len(a))\n\n# Check String\ntxt = \"The best things in life are free!\"\nprint(\"free\" in txt)\n\n# Slicing\nb = \"Hello, World!\"\nprint(b[2:5])\nprint(b[:5])\nprint(b[2:])\nprint(b[-5:-2])\n\n# Modify Strings\nprint(a.upper())\nprint(a.lower())\nprint(a.strip()) # returns \"Hello, World!\"\nprint(a.replace(\"H\", \"J\"))\nprint(a.split(\",\")) # returns ['Hello', ' World!']\n\n# Concatenation\na = \"Hello\"\nb = \"World\"\nc = a + \" \" + b\nprint(c)\n\n# Format Strings\nage = 36\ntxt = \"My name is John, and I am {}\"\nprint(txt.format(age))\n\n# Escape Characters\ntxt = \"We are the so-called \\\"Vikings\\\" from the north.\"\n"
            },
            {
                "title": "Booleans",
                "filename": "11_Booleans.py",
                "description": "Booleans represent one of two values: True or False.",
                "code": "# Python Booleans\n\"\"\"\nBooleans represent one of two values: True or False.\n\"\"\"\n\nprint(10 > 9)\nprint(10 == 9)\nprint(10 < 9)\n\na = 200\nb = 33\n\nif b > a:\n  print(\"b is greater than a\")\nelse:\n  print(\"b is not greater than a\")\n\n# Evaluate Values and Variables\nprint(bool(\"Hello\"))\nprint(bool(15))\n\n# Most Values are True\n# Almost any value is evaluated to True if it has some sort of content.\n# Any string is True, except empty strings.\n# Any number is True, except 0.\n# Any list, tuple, set, and dictionary are True, except empty ones.\n\n# Some Values are False\nbool(False)\nbool(None)\nbool(0)\nbool(\"\")\nbool(())\nbool([])\nbool({})\n"
            },
            {
                "title": "Lists",
                "filename": "13_Lists.py",
                "description": "Lists are used to store multiple items in a single variable.",
                "code": "# Python Lists\n\"\"\"\nLists are used to store multiple items in a single variable.\nLists are created using square brackets.\nList items are ordered, changeable, and allow duplicate values.\n\"\"\"\n\nthislist = [\"apple\", \"banana\", \"cherry\"]\nprint(thislist)\n\n# Access Items\nprint(thislist[1])\nprint(thislist[-1])\n\n# Change Item Value\nthislist[1] = \"blackcurrant\"\nprint(thislist)\n\n# Loop Through a List\nfor x in thislist:\n  print(x)\n\n# Check if Item Exists\nif \"apple\" in thislist:\n  print(\"Yes, 'apple' is in the fruits list\")\n\n# List Length\nprint(len(thislist))\n\n# Add Items\nthislist.append(\"orange\")\nthislist.insert(1, \"lemon\")\n\n# Remove Items\nthislist.remove(\"blackcurrant\")\nthislist.pop()\ndel thislist[0]\n# thislist.clear()\n\n# List Comprehension\nfruits = [\"apple\", \"banana\", \"cherry\", \"kiwi\", \"mango\"]\nnewlist = [x for x in fruits if \"a\" in x]\nprint(newlist)\n\n# Sort List\nthislist.sort()\nprint(thislist)\n\n# Copy a List\nmylist = thislist.copy()\n\n# Join Two Lists\nlist1 = [\"a\", \"b\", \"c\"]\nlist2 = [1, 2, 3]\nlist3 = list1 + list2\nprint(list3)\n"
            },
            {
                "title": "Dictionaries",
                "filename": "16_Dictionaries.py",
                "description": "Dictionaries are used to store data values in key:value pairs.",
                "code": "# Python Dictionaries\n\"\"\"\nDictionaries are used to store data values in key:value pairs.\nA dictionary is a collection which is ordered*, changeable and do not allow duplicates.\n\"\"\"\n\nthisdict = {\n  \"brand\": \"Ford\",\n  \"model\": \"Mustang\",\n  \"year\": 1964\n}\nprint(thisdict)\n\n# Accessing Items\nx = thisdict[\"model\"]\nx = thisdict.get(\"model\")\n\n# Change Values\nthisdict[\"year\"] = 2018\n\n# Loop Through a Dictionary\nfor x in thisdict:\n  print(x) # prints keys\n\nfor x in thisdict.values():\n  print(x) # prints values\n\nfor x, y in thisdict.items():\n  print(x, y) # prints both\n\n# Check if Key Exists\nif \"model\" in thisdict:\n  print(\"Yes, 'model' is one of the keys in the thisdict dictionary\")\n\n# Dictionary Length\nprint(len(thisdict))\n\n# Adding Items\nthisdict[\"color\"] = \"red\"\n\n# Removing Items\nthisdict.pop(\"model\")\ndel thisdict[\"brand\"]\n# thisdict.clear()\n\n# Nested Dictionaries\nmyfamily = {\n  \"child1\" : {\n    \"name\" : \"Emil\",\n    \"year\" : 2004\n  },\n  \"child2\" : {\n    \"name\" : \"Tobias\",\n    \"year\" : 2007\n  }\n}\n"
            },
            {
                "title": "If Else",
                "filename": "17_If_Else.py",
                "description": "Python supports the usual logical conditions from mathematics.",
                "code": "# Python If...Else\n\"\"\"\nPython supports the usual logical conditions from mathematics.\n\"\"\"\n\na = 33\nb = 200\nif b > a:\n  print(\"b is greater than a\")\nelif a == b:\n  print(\"a and b are equal\")\nelse:\n  print(\"a is greater than b\")\n\n# Short Hand If\nif a > b: print(\"a is greater than b\")\n\n# Short Hand If ... Else\nprint(\"A\") if a > b else print(\"B\")\n\n# Logical Operators\n# and, or, not\nif a < b and b > 10:\n  print(\"Both conditions are True\")\n\n# Nested If\nx = 41\nif x > 10:\n  print(\"Above ten,\")\n  if x > 20:\n    print(\"and also above 20!\")\n  else:\n    print(\"but not above 20.\")\n\n# The pass Statement\n# if statements cannot be empty, but if you for some reason \n# have an if statement with no content, put in the pass statement to avoid getting an error.\nif b > a:\n  pass\n"
            },
            {
                "title": "Match",
                "filename": "18_Match.py",
                "description": "The match statement is a structural pattern matching tool.",
                "code": "# Python Match Statement (Python 3.10+)\n\"\"\"\nThe match statement is a structural pattern matching tool.\n\"\"\"\n\ndef http_error(status):\n    match status:\n        case 400:\n            return \"Bad request\"\n        case 404:\n            return \"Not found\"\n        case 418:\n            return \"I'm a teapot\"\n        case 500 | 501 | 502: # Pipe | means OR\n            return \"Server error\"\n        case _: # Underscore _ is the wildcard\n            return \"Something's wrong with the internet\"\n\nprint(http_error(404))\nprint(http_error(501))\nprint(http_error(999))\n"
            },
            {
                "title": "For Loops",
                "filename": "20_For_Loops.py",
                "description": "A for loop is used for iterating over a sequence (that is either a list, a tuple, a dictionary, a set, or a string).",
                "code": "# Python For Loops\n\"\"\"\nA for loop is used for iterating over a sequence (that is either a list, a tuple, a dictionary, a set, or a string).\n\"\"\"\n\nfruits = [\"apple\", \"banana\", \"cherry\"]\nfor x in fruits:\n  print(x)\n\n# Looping Through a String\nfor x in \"banana\":\n  print(x)\n\n# The break Statement\nfor x in fruits:\n  print(x)\n  if x == \"banana\":\n    break\n\n# The continue Statement\nfor x in fruits:\n  if x == \"banana\":\n    continue\n  print(x)\n\n# The range() Function\nfor x in range(6):\n  print(x)\n\nfor x in range(2, 6):\n  print(x)\n\nfor x in range(2, 30, 3):\n  print(x)\n\n# Else in For Loop\nfor x in range(6):\n  print(x)\nelse:\n  print(\"Finally finished!\")\n\n# Nested Loops\nadj = [\"red\", \"big\", \"tasty\"]\nfor x in adj:\n  for y in fruits:\n    print(x, y)\n\n# The pass Statement\nfor x in [0, 1, 2]:\n  pass\n"
            },
            {
                "title": "Functions",
                "filename": "21_Functions.py",
                "description": "A function is a block of code which only runs when it is called.",
                "code": "# Python Functions\n\"\"\"\nA function is a block of code which only runs when it is called.\nYou can pass data, known as parameters, into a function.\nA function can return data as a result.\n\"\"\"\n\ndef my_function():\n  print(\"Hello from a function\")\n\nmy_function()\n\n# Arguments\ndef my_function_with_args(fname):\n  print(fname + \" Refsnes\")\n\nmy_function_with_args(\"Emil\")\nmy_function_with_args(\"Tobias\")\n\n# Number of Arguments\ndef my_function_2_args(fname, lname):\n  print(fname + \" \" + lname)\n\nmy_function_2_args(\"Emil\", \"Refsnes\")\n\n# Arbitrary Arguments, *args\ndef my_function_args(*kids):\n  print(\"The youngest child is \" + kids[2])\n\nmy_function_args(\"Emil\", \"Tobias\", \"Linus\")\n\n# Keyword Arguments\ndef my_function_kwargs(child3, child2, child1):\n  print(\"The youngest child is \" + child3)\n\nmy_function_kwargs(child1 = \"Emil\", child2 = \"Tobias\", child3 = \"Linus\")\n\n# Arbitrary Keyword Arguments, **kwargs\ndef my_function_kw_args(**kid):\n  print(\"His last name is \" + kid[\"lname\"])\n\nmy_function_kw_args(fname = \"Tobias\", lname = \"Refsnes\")\n\n# Default Parameter Value\ndef my_function_default(country = \"Norway\"):\n  print(\"I am from \" + country)\n\nmy_function_default(\"Sweden\")\nmy_function_default()\n\n# Passing a List as an Argument\ndef my_function_list(food):\n  for x in food:\n    print(x)\n\nfruits = [\"apple\", \"banana\", \"cherry\"]\nmy_function_list(fruits)\n\n# Return Values\ndef my_function_return(x):\n  return 5 * x\n\nprint(my_function_return(3))\n\n# The pass Statement\ndef myfunction():\n  pass\n\n# Positional-Only Arguments\ndef my_function_pos(x, /):\n  print(x)\n\nmy_function_pos(3)\n\n# Keyword-Only Arguments\ndef my_function_key(*, x):\n  print(x)\n\nmy_function_key(x = 3)\n\n# Recursion\ndef tri_recursion(k):\n  if(k > 0):\n    result = k + tri_recursion(k - 1)\n    print(result)\n  else:\n    result = 0\n  return result\n\nprint(\"\\n\\nRecursion Example Results\")\ntri_recursion(6)\n"
            },
            {
                "title": "JSON",
                "filename": "28_JSON.py",
                "description": "JSON is a syntax for storing and exchanging data.",
                "code": "# Python JSON\n\"\"\"\nJSON is a syntax for storing and exchanging data.\nJSON is text, written with JavaScript object notation.\n\"\"\"\n\nimport json\n\n# JSON to Python (Parse JSON)\nx =  '{ \"name\":\"John\", \"age\":30, \"city\":\"New York\"}'\ny = json.loads(x)\nprint(y[\"age\"])\n\n# Python to JSON (Convert)\nx = {\n  \"name\": \"John\",\n  \"age\": 30,\n  \"city\": \"New York\"\n}\ny = json.dumps(x)\nprint(y)\n\n# Convert Python objects into JSON strings\nprint(json.dumps({\"name\": \"John\", \"age\": 30}))\nprint(json.dumps([\"apple\", \"bananas\"]))\nprint(json.dumps((\"apple\", \"bananas\")))\nprint(json.dumps(\"hello\"))\nprint(json.dumps(42))\nprint(json.dumps(31.76))\nprint(json.dumps(True))\nprint(json.dumps(False))\nprint(json.dumps(None))\n\n# Format the Result (Indent)\nprint(json.dumps(x, indent=4))\n\n# Order the Result\nprint(json.dumps(x, indent=4, sort_keys=True))\n"
            },
            {
                "title": "RegEx",
                "filename": "29_RegEx.py",
                "description": "A RegEx, or Regular Expression, is a sequence of characters that forms a search pattern.",
                "code": "# Python RegEx\n\"\"\"\nA RegEx, or Regular Expression, is a sequence of characters that forms a search pattern.\n\"\"\"\n\nimport re\n\ntxt = \"The rain in Spain\"\nx = re.search(\"^The.*Spain$\", txt)\n\nif x:\n  print(\"YES! We have a match!\")\nelse:\n  print(\"No match\")\n\n# re Functions\n# findall - Returns a list containing all matches\n# search - Returns a Match object if there is a match anywhere in the string\n# split - Returns a list where the string has been split at each match\n# sub - Replaces one or many matches with a string\n\n# findall\nx = re.findall(\"ai\", txt)\nprint(x)\n\n# search\nx = re.search(\"\\s\", txt)\nprint(\"The first white-space character is located in position:\", x.start())\n\n# split\nx = re.split(\"\\s\", txt)\nprint(x)\n\n# sub\nx = re.sub(\"\\s\", \"9\", txt)\nprint(x)\n"
            },
            {
                "title": "Try Except",
                "filename": "31_Try_Except.py",
                "description": "The try block lets you test a block of code for errors.",
                "code": "# Python Try...Except\n\"\"\"\nThe try block lets you test a block of code for errors.\nThe except block lets you handle the error.\nThe else block lets you execute code when there is no error.\nThe finally block lets you execute code, regardless of the result of the try- and except blocks.\n\"\"\"\n\ntry:\n  print(x)\nexcept NameError:\n  print(\"Variable x is not defined\")\nexcept:\n  print(\"Something else went wrong\")\n\n# Else\ntry:\n  print(\"Hello\")\nexcept:\n  print(\"Something went wrong\")\nelse:\n  print(\"Nothing went wrong\")\n\n# Finally\ntry:\n  print(x)\nexcept:\n  print(\"Something went wrong\")\nfinally:\n  print(\"The 'try except' is finished\")\n\n# Raise an exception\nx = -1\n# if x < 0:\n#   raise Exception(\"Sorry, no numbers below zero\")\n\nx = \"hello\"\n# if not type(x) is int:\n#   raise TypeError(\"Only integers are allowed\")\n"
            },
            {
                "title": "Environment",
                "filename": "35_Environment.py",
                "description": "This file covers PIP and Virtual Environments.",
                "code": "# Python Environment Management\n\"\"\"\nThis file covers PIP and Virtual Environments.\n\"\"\"\n\n# 1. PIP (Package Installer for Python)\n# Check if PIP is installed:\n# pip --version\n\n# Install a package:\n# pip install camelcase\n\n# Uninstall a package:\n# pip uninstall camelcase\n\n# List packages:\n# pip list\n\n# 2. Virtual Environments\n# A virtual environment is a tool that helps to keep the dependencies required by \n# different projects separate by creating isolated python virtual environments for them.\n\n# Install virtualenv:\n# pip install virtualenv\n\n# Create a virtual environment:\n# python -m venv myenv\n\n# Activate (Windows):\n# .\\myenv\\Scripts\\activate\n\n# Deactivate:\n# deactivate\n"
            }
        ]
    },
    {
        "name": "Object Oriented Programming",
        "slug": "02_OOP",
        "items": [
            {
                "title": "Classes",
                "filename": "01_Classes.py",
                "description": "Python is an object oriented programming language.",
                "code": "# Python Classes/Objects\n\"\"\"\nPython is an object oriented programming language.\nAlmost everything in Python is an object, with its properties and methods.\nA Class is like an object constructor, or a \"blueprint\" for creating objects.\n\"\"\"\n\nclass MyClass:\n  x = 5\n\np1 = MyClass()\nprint(p1.x)\n\n# The __init__() Function\nclass Person:\n  def __init__(self, name, age):\n    self.name = name\n    self.age = age\n\np1 = Person(\"John\", 36)\n\nprint(p1.name)\nprint(p1.age)\n\n# The __str__() Function\nclass PersonStr:\n  def __init__(self, name, age):\n    self.name = name\n    self.age = age\n\n  def __str__(self):\n    return f\"{self.name}({self.age})\"\n\np1 = PersonStr(\"John\", 36)\nprint(p1)\n\n# Object Methods\nclass PersonMethod:\n  def __init__(self, name, age):\n    self.name = name\n    self.age = age\n\n  def myfunc(self):\n    print(\"Hello my name is \" + self.name)\n\np1 = PersonMethod(\"John\", 36)\np1.myfunc()\n\n# The self Parameter\n# The self parameter is a reference to the current instance of the class, \n# and is used to access variables that belongs to the class.\n\n# Modify Object Properties\np1.age = 40\n\n# Delete Object Properties\ndel p1.age\n\n# Delete Objects\ndel p1\n\n# The pass Statement\nclass PersonEmpty:\n  pass\n"
            },
            {
                "title": "Inheritance",
                "filename": "02_Inheritance.py",
                "description": "Inheritance allows us to define a class that inherits all the methods and properties from another class.",
                "code": "# Python Inheritance\n\"\"\"\nInheritance allows us to define a class that inherits all the methods and properties from another class.\nParent class is the class being inherited from, also called base class.\nChild class is the class that inherits from another class, also called derived class.\n\"\"\"\n\nclass Person:\n  def __init__(self, fname, lname):\n    self.firstname = fname\n    self.lastname = lname\n\n  def printname(self):\n    print(self.firstname, self.lastname)\n\n# Use the Person class to create an object, and then execute the printname method:\nx = Person(\"John\", \"Doe\")\nx.printname()\n\n# Create a Child Class\nclass Student(Person):\n  pass\n\nx = Student(\"Mike\", \"Olsen\")\nx.printname()\n\n# Add the __init__() Function\nclass StudentInit(Person):\n  def __init__(self, fname, lname, year):\n    super().__init__(fname, lname)\n    self.graduationyear = year\n\n  def welcome(self):\n    print(\"Welcome\", self.firstname, self.lastname, \"to the class of\", self.graduationyear)\n\nx = StudentInit(\"Mike\", \"Olsen\", 2019)\nx.welcome()\n"
            },
            {
                "title": "Polymorphism",
                "filename": "03_Polymorphism.py",
                "description": "Polymorphism means 'many forms'. It allows different classes to have methods with the same name.",
                "code": "# Python OOP - Polymorphism\n\"\"\"\nPolymorphism means 'many forms'. It allows different classes to have methods with the same name.\n\"\"\"\n\nclass Dog:\n    def speak(self):\n        return \"Woof!\"\n\nclass Cat:\n    def speak(self):\n        return \"Meow!\"\n\nclass Duck:\n    def speak(self):\n        return \"Quack!\"\n\ndef animal_sound(animal):\n    print(animal.speak())\n\n# Same function call works for different types\nanimals = [Dog(), Cat(), Duck()]\nfor a in animals:\n    animal_sound(a)\n"
            },
            {
                "title": "Encapsulation",
                "filename": "04_Encapsulation.py",
                "description": "Encapsulation restricts direct access to data. In Python, use prefix _ (protected) or __ (private).",
                "code": "# Python OOP - Encapsulation\n\"\"\"\nEncapsulation restricts direct access to data. In Python, use prefix _ (protected) or __ (private).\n\"\"\"\n\nclass BankAccount:\n    def __init__(self, balance):\n        self.__balance = balance # Private attribute\n\n    def deposit(self, amount):\n        if amount > 0:\n            self.__balance += amount\n            print(f\"Deposited {amount}\")\n\n    def get_balance(self):\n        return self.__balance\n\naccount = BankAccount(1000)\naccount.deposit(500)\nprint(f\"Balance: {account.get_balance()}\")\n\n# print(account.__balance) # This will raise an AttributeError\n"
            },
            {
                "title": "Abstraction",
                "filename": "05_Abstraction.py",
                "description": "Abstraction hides complexity. Using Abstract Base Classes (ABC) enforces child classes to implement methods.",
                "code": "# Python OOP - Abstraction\n\"\"\"\nAbstraction hides complexity. Using Abstract Base Classes (ABC) enforces child classes to implement methods.\n\"\"\"\nfrom abc import ABC, abstractmethod\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self):\n        pass\n\nclass Square(Shape):\n    def __init__(self, side):\n        self.side = side\n    def area(self):\n        return self.side * self.side\n\nclass Circle(Shape):\n    def __init__(self, radius):\n        self.radius = radius\n    def area(self):\n        return 3.14 * self.radius * self.radius\n\n# s = Shape() # This would raise an error\nprint(f\"Square Area: {Square(5).area()}\")\nprint(f\"Circle Area: {Circle(3).area()}\")\n"
            },
            {
                "title": "Magic Methods",
                "filename": "06_Magic_Methods.py",
                "description": "Special methods that start and end with __. They allow you to define behavior for built-in operations.",
                "code": "# Python OOP - Magic Methods (Dunder)\n\"\"\"\nSpecial methods that start and end with __. They allow you to define behavior for built-in operations.\n\"\"\"\n\nclass Book:\n    def __init__(self, title, author, pages):\n        self.title = title\n        self.author = author\n        self.pages = pages\n\n    def __str__(self): # String representation\n        return f\"'{self.title}' by {self.author}\"\n\n    def __len__(self): # Length representation\n        return self.pages\n\n    def __add__(self, other): # Custom addition\n        return self.pages + other.pages\n\nb1 = Book(\"Python Basics\", \"John Doe\", 300)\nb2 = Book(\"Mastering OOP\", \"Jane Smith\", 500)\n\nprint(b1)\nprint(f\"Length of b1: {len(b1)}\")\nprint(f\"Combined pages: {b1 + b2}\")\n"
            },
            {
                "title": "Property Decorators",
                "filename": "07_Property_Decorators.py",
                "description": "Use @property to treat a method like an attribute. Includes getters, setters, and deleters.",
                "code": "# Python OOP - Property Decorators\n\"\"\"\nUse @property to treat a method like an attribute. Includes getters, setters, and deleters.\n\"\"\"\n\nclass Employee:\n    def __init__(self, first, last):\n        self.first = first\n        self.last = last\n\n    @property\n    def email(self):\n        return f\"{self.first.lower()}.{self.last.lower()}@email.com\"\n\n    @property\n    def fullname(self):\n        return f\"{self.first} {self.last}\"\n\n    @fullname.setter\n    def fullname(self, name):\n        first, last = name.split(' ')\n        self.first = first\n        self.last = last\n\nemp = Employee(\"John\", \"Doe\")\nprint(emp.email)\nemp.fullname = \"Jane Smith\"\nprint(emp.first)\nprint(emp.fullname)\n"
            },
            {
                "title": "Class vs Static Methods",
                "filename": "08_Class_vs_Static_Methods.py",
                "description": "@classmethod takes 'cls' as first argument. @staticmethod takes no implied first argument.",
                "code": "# Python OOP - Class vs Static Methods\n\"\"\"\n@classmethod takes 'cls' as first argument. @staticmethod takes no implied first argument.\n\"\"\"\n\nclass Student:\n    school = \"Python High\" # Class Variable\n\n    def __init__(self, name):\n        self.name = name\n\n    @classmethod\n    def set_school(cls, name):\n        cls.school = name\n\n    @staticmethod\n    def is_holiday(day):\n        return day in [\"Saturday\", \"Sunday\"]\n\ns1 = Student(\"Alice\")\nprint(f\"Original School: {Student.school}\")\nStudent.set_school(\"Code Academy\")\nprint(f\"New School: {Student.school}\")\n\nprint(f\"Is Sunday a holiday? {Student.is_holiday('Sunday')}\")\n"
            },
            {
                "title": "Inner Classes",
                "filename": "09_Inner_Classes.py",
                "description": "A class defined inside another class. Used for logical grouping of related entities.",
                "code": "# Python OOP - Inner Classes\n\"\"\"\nA class defined inside another class. Used for logical grouping of related entities.\n\"\"\"\n\nclass Computer:\n    def __init__(self, brand, cpu_name):\n        self.brand = brand\n        self.cpu = self.CPU(cpu_name) # Create inner class instance\n\n    def show(self):\n        print(f\"Computer: {self.brand}\")\n        self.cpu.show()\n\n    class CPU: # Inner Class\n        def __init__(self, name):\n            self.name = name\n        def show(self):\n            print(f\"Processor: {self.name}\")\n\ncomp1 = Computer(\"Dell\", \"Intel i7\")\ncomp1.show()\n"
            },
            {
                "title": "Method Overriding",
                "filename": "10_Method_Overriding.py",
                "description": "A child class provides a specific implementation of a method already provided by its parent.",
                "code": "# Python OOP - Method Overriding\n\"\"\"\nA child class provides a specific implementation of a method already provided by its parent.\n\"\"\"\n\nclass Parent:\n    def show(self):\n        print(\"This is Parent's show()\")\n\nclass Child(Parent):\n    def show(self): # Overriding\n        super().show() # Call parent method\n        print(\"This is Child's specific show()\")\n\nc = Child()\nc.show()\n\n# Note: Python does not support standard Method Overloading (same name, diff params) \n# like Java, but you can achieve it using default arguments:\nclass MathOp:\n    def add(self, a, b, c=0):\n        return a + b + c\n\nm = MathOp()\nprint(f\"Add 2: {m.add(5, 5)}\")\nprint(f\"Add 3: {m.add(5, 5, 5)}\")\n"
            },
            {
                "title": "Composition",
                "filename": "11_Composition.py",
                "description": "Composition represents 'has-a' relationship. A class contains an instance of another class.",
                "code": "# Python OOP - Composition\n\"\"\"\nComposition represents 'has-a' relationship. A class contains an instance of another class.\n\"\"\"\n\nclass Salary:\n    def __init__(self, base, bonus):\n        self.base = base\n        self.bonus = bonus\n\n    def annual_salary(self):\n        return (self.base * 12) + self.bonus\n\nclass Employee:\n    def __init__(self, name, salary_obj):\n        self.name = name\n        self.salary = salary_obj # Composition\n\n    def total_salary(self):\n        return self.salary.annual_salary()\n\ns = Salary(5000, 2000)\ne = Employee(\"Mark\", s)\nprint(f\"Employee {e.name} earns {e.total_salary()} annually.\")\n"
            },
            {
                "title": "Multiple Inheritance",
                "filename": "12_Multiple_Inheritance.py",
                "description": "Inheriting from more than one class. Python uses Method Resolution Order (MRO).",
                "code": "# Python OOP - Multiple Inheritance & MRO\n\"\"\"\nInheriting from more than one class. Python uses Method Resolution Order (MRO).\n\"\"\"\n\nclass A:\n    def show(self):\n        print(\"In A\")\n\nclass B:\n    def show(self):\n        print(\"In B\")\n\nclass C(A, B): # Multiple Inheritance\n    pass\n\nobj = C()\nobj.show() # Shows A because of order in class C(A, B)\nprint(f\"MRO: {C.mro()}\")\n"
            }
        ]
    },
    {
        "name": "File Management",
        "slug": "03_File_Handling",
        "items": [
            {
                "title": "File Handling",
                "filename": "01_File_Handling.py",
                "description": "File handling is an important part of any web application.",
                "code": "# Python File Handling\n\"\"\"\nFile handling is an important part of any web application.\nPython has several functions for creating, reading, updating, and deleting files.\n\"\"\"\n\n# Open a File\n# \"r\" - Read - Default value. Opens a file for reading, error if the file does not exist\n# \"a\" - Append - Opens a file for appending, creates the file if it does not exist\n# \"w\" - Write - Opens a file for writing, creates the file if it does not exist\n# \"x\" - Create - Creates the specified file, returns an error if the file exists\n\n# \"t\" - Text - Default value. Text mode\n# \"b\" - Binary - Binary mode (e.g. images)\n\n# Create and Write to a File\nf = open(\"demofile.txt\", \"w\")\nf.write(\"Woops! I have deleted the content!\")\nf.close()\n\n# Append to a File\nf = open(\"demofile.txt\", \"a\")\nf.write(\"Now the file has more content!\")\nf.close()\n\n# Read a File\nf = open(\"demofile.txt\", \"r\")\nprint(f.read())\nf.close()\n\n# Read Only Parts of the File\nf = open(\"demofile.txt\", \"r\")\nprint(f.read(5))\nf.close()\n\n# Read Lines\nf = open(\"demofile.txt\", \"r\")\nprint(f.readline())\nf.close()\n\n# Delete a File\nimport os\nif os.path.exists(\"demofile.txt\"):\n  os.remove(\"demofile.txt\")\nelse:\n  print(\"The file does not exist\")\n\n# Delete Folder\n# os.rmdir(\"myfolder\")\n"
            },
            {
                "title": "Read File",
                "filename": "01_Read_File.py",
                "description": "Different ways to read data from a text file.",
                "code": "# Python File Handling - Reading Files\n\"\"\"\nDifferent ways to read data from a text file.\n\"\"\"\n\nfile_path = \"example.txt\"\n\n# Create a sample file first\nwith open(file_path, \"w\") as f:\n    f.write(\"Line 1: Hello Python\\nLine 2: File Handling\\nLine 3: Reading data\")\n\n# 1. Read entire file\nwith open(file_path, \"r\") as f:\n    print(\"--- Entire File ---\")\n    print(f.read())\n\n# 2. Read line by line\nwith open(file_path, \"r\") as f:\n    print(\"\\n--- Line by Line ---\")\n    for line in f:\n        print(line.strip())\n\n# 3. Read into a list\nwith open(file_path, \"r\") as f:\n    print(\"\\n--- Into List ---\")\n    lines = f.readlines()\n    print(lines)\n"
            },
            {
                "title": "Write File",
                "filename": "02_Write_File.py",
                "description": "Writing and overwriting data in text files.",
                "code": "# Python File Handling - Writing Files\n\"\"\"\nWriting and overwriting data in text files.\n\"\"\"\n\nfile_path = \"output.txt\"\n\n# 'w' mode overwrites existing content\nwith open(file_path, \"w\") as f:\n    f.write(\"This content was written using 'w' mode.\\n\")\n    f.write(\"New lines are added explicitly.\")\n\nprint(f\"Data written to {file_path}\")\n"
            },
            {
                "title": "Append File",
                "filename": "03_Append_File.py",
                "description": "Adding data to the end of an existing file without overwriting.",
                "code": "# Python File Handling - Appending Files\n\"\"\"\nAdding data to the end of an existing file without overwriting.\n\"\"\"\n\nfile_path = \"output.txt\"\n\n# 'a' mode appends to the end\nwith open(file_path, \"a\") as f:\n    f.write(\"\\nThis line was appended using 'a' mode.\")\n\nprint(f\"Data appended to {file_path}\")\n"
            },
            {
                "title": "JSON Files",
                "filename": "04_JSON_Files.py",
                "description": "Reading and writing JSON data using the built-in 'json' module.",
                "code": "# Python File Handling - JSON Support\n\"\"\"\nReading and writing JSON data using the built-in 'json' module.\n\"\"\"\nimport json\n\ndata = {\n    \"name\": \"Python Mastery\",\n    \"version\": 2.0,\n    \"features\": [\"Modern Navigation\", \"Build-in Interpreter\", \"OOP Examples\"]\n}\n\n# Writing JSON\nwith open(\"data.json\", \"w\") as f:\n    json.dump(data, f, indent=4)\n\n# Reading JSON\nwith open(\"data.json\", \"r\") as f:\n    loaded_data = json.load(f)\n    print(f\"Loaded Name: {loaded_data['name']}\")\n"
            },
            {
                "title": "CSV Files",
                "filename": "05_CSV_Files.py",
                "description": "Reading and writing CSV files using the 'csv' module.",
                "code": "# Python File Handling - CSV Support\n\"\"\"\nReading and writing CSV files using the 'csv' module.\n\"\"\"\nimport csv\n\nfile_path = \"employees.csv\"\n\n# Writing CSV\nwith open(file_path, \"w\", newline='') as f:\n    writer = csv.writer(f)\n    writer.writerow([\"ID\", \"Name\", \"Role\"])\n    writer.writerow([1, \"Alice\", \"Developer\"])\n    writer.writerow([2, \"Bob\", \"Designer\"])\n\n# Reading CSV\nwith open(file_path, \"r\") as f:\n    reader = csv.reader(f)\n    print(\"--- CSV Content ---\")\n    for row in reader:\n        print(row)\n        \n# Reading CSV as dictionary\nwith open(file_path, \"r\") as f:\n    dict_reader = csv.DictReader(f)\n    print(\"\\n--- CSV as Dict ---\")\n    for row in dict_reader:\n        print(f\"{row['Name']} works as a {row['Role']}\")\n"
            },
            {
                "title": "Binary Files",
                "filename": "06_Binary_Files.py",
                "description": "Reading and writing binary data (like images or encrypted files).",
                "code": "# Python File Handling - Binary Files\n\"\"\"\nReading and writing binary data (like images or encrypted files).\n\"\"\"\n\n# Writing binary data\nwith open(\"binary.dat\", \"wb\") as f:\n    f.write(b\"\\x48\\x65\\x6c\\x6c\\x6f\\x20\\x42\\x69\\x6e\\x61\\x72\\x79\")\n\n# Reading binary data\nwith open(\"binary.dat\", \"rb\") as f:\n    content = f.read()\n    print(f\"Binary Content: {content}\")\n    print(f\"Decoded: {content.decode('utf-8')}\")\n"
            },
            {
                "title": "Directory Ops",
                "filename": "07_Directory_Ops.py",
                "description": "Managing directories using the 'os' and 'pathlib' modules.",
                "code": "# Python File Handling - Directory Operations\n\"\"\"\nManaging directories using the 'os' and 'pathlib' modules.\n\"\"\"\nimport os\nfrom pathlib import Path\n\n# Using os module\nif not os.path.exists(\"test_dir\"):\n    os.makedirs(\"test_dir\")\n    print(\"Directory created using 'os'\")\n\n# Listing files\nprint(f\"Current Directory Contents: {os.listdir('.')}\")\n\n# Using Pathlib (Modern approach)\np = Path(\"test_dir\") / \"nested_file.txt\"\np.write_text(\"Created using Pathlib\")\nprint(f\"Pathlib file created: {p.exists()}\")\n\n# Clean up\nif os.path.exists(\"test_dir/nested_file.txt\"):\n    os.remove(\"test_dir/nested_file.txt\")\nos.rmdir(\"test_dir\")\nprint(\"Cleaned up directory\")\n"
            },
            {
                "title": "File Metadata",
                "filename": "08_File_Metadata.py",
                "description": "Getting size, modification time, and other attributes of a file.",
                "code": "# Python File Handling - File Metadata\n\"\"\"\nGetting size, modification time, and other attributes of a file.\n\"\"\"\nimport os\nimport time\n\nfile_path = \"metadata_sample.txt\"\nwith open(file_path, \"w\") as f: f.write(\"Metadata test\")\n\n# Get stats\nstats = os.stat(file_path)\n\nprint(f\"File Size: {stats.st_size} bytes\")\nprint(f\"Created Time: {time.ctime(stats.st_ctime)}\")\nprint(f\"Modified Time: {time.ctime(stats.st_mtime)}\")\n\n# Check if it's a file or directory\nprint(f\"Is File: {os.path.isfile(file_path)}\")\nprint(f\"Is Directory: {os.path.isdir(file_path)}\")\n"
            },
            {
                "title": "Temp Files",
                "filename": "09_Temp_Files.py",
                "description": "Creating secure temporary files and directories that get deleted automatically.",
                "code": "# Python File Handling - Temporary Files\n\"\"\"\nCreating secure temporary files and directories that get deleted automatically.\n\"\"\"\nimport tempfile\nimport os\n\n# Create temporary file\nwith tempfile.NamedTemporaryFile(delete=True) as tf:\n    print(f\"Temporary file created at: {tf.name}\")\n    tf.write(b\"Sensitive temporary data\")\n    tf.seek(0)\n    print(f\"Data read back: {tf.read()}\")\n\n# Temporary file is automatically deleted after 'with' block\nprint(f\"Still exists? {os.path.exists(tf.name)}\")\n"
            },
            {
                "title": "Exception Handling",
                "filename": "10_Exception_Handling.py",
                "description": "Gracefully handling common file-related errors like FileNotFound.",
                "code": "# Python File Handling - Exception Handling\n\"\"\"\nGracefully handling common file-related errors like FileNotFound.\n\"\"\"\n\nfile_path = \"non_existent_file.txt\"\n\ntry:\n    with open(file_path, \"r\") as f:\n        content = f.read()\nexcept FileNotFoundError:\n    print(f\"Error: The file '{file_path}' was not found.\")\nexcept PermissionError:\n    print(\"Error: You don't have permission to read this file.\")\nexcept Exception as e:\n    print(f\"An unexpected error occurred: {e}\")\nfinally:\n    print(\"Execution complete (finally block).\")\n"
            }
        ]
    },
    {
        "name": "Libraries & Frameworks",
        "slug": "04_Modules",
        "items": [
            {
                "title": "Datetime",
                "filename": "01_Datetime.py",
                "description": "Managing dates, times, and formatting using the 'datetime' module.",
                "code": "# Python Modules - Datetime\n\"\"\"\nManaging dates, times, and formatting using the 'datetime' module.\n\"\"\"\nfrom datetime import datetime, date, timedelta\n\n# Current time\nnow = datetime.now()\nprint(f\"Now: {now}\")\nprint(f\"Formatted: {now.strftime('%Y-%m-%d %H:%M:%S')}\")\n\n# Create specific date\nbirthday = date(2000, 1, 1)\nprint(f\"Birthday: {birthday}\")\n\n# Time calculations\nfuture = now + timedelta(days=5, hours=2)\nprint(f\"Time in 5 days, 2 hours: {future}\")\n\n# Difference\ndiff = now - datetime(2025, 1, 1)\nprint(f\"Days since start of 2025: {diff.days}\")\n"
            },
            {
                "title": "NumPy",
                "filename": "01_NumPy.py",
                "description": "NumPy is a Python library used for working with arrays.",
                "code": "# NumPy Tutorial\n\"\"\"\nNumPy is a Python library used for working with arrays.\nIt also has functions for working in domain of linear algebra, fourier transform, and matrices.\n\"\"\"\n\nimport numpy as np\n\n# Create Array\narr = np.array([1, 2, 3, 4, 5])\nprint(arr)\nprint(type(arr))\n\n# 0-D Arrays\narr0 = np.array(42)\n\n# 1-D Arrays\narr1 = np.array([1, 2, 3, 4, 5])\n\n# 2-D Arrays\narr2 = np.array([[1, 2, 3], [4, 5, 6]])\n\n# 3-D Arrays\narr3 = np.array([[[1, 2, 3], [4, 5, 6]], [[1, 2, 3], [4, 5, 6]]])\n\n# Check Number of Dimensions\nprint(arr3.ndim)\n\n# Array Indexing\nprint(arr1[0])\nprint(arr2[0, 1])\n\n# Array Slicing\nprint(arr1[1:4])\n\n# Data Types in NumPy\n# i - integer, b - boolean, u - unsigned integer, f - float, c - complex float, m - timedelta, M - datetime, O - object, S - string, U - unicode string, V - fixed chunk of memory for other type ( void )\nprint(arr.dtype)\n\n# Reshaping Arrays\narr = np.array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])\nnewarr = arr.reshape(4, 3)\nprint(newarr)\n\n# Iterating Arrays\nfor x in arr2:\n  for y in x:\n    print(y)\n\n# Joining Arrays\narr1 = np.array([1, 2, 3])\narr2 = np.array([4, 5, 6])\narr = np.concatenate((arr1, arr2))\n\n# Splitting Arrays\narr = np.array([1, 2, 3, 4, 5, 6])\nnewarr = np.array_split(arr, 3)\n\n# Searching Arrays\narr = np.array([1, 2, 3, 4, 5, 4, 4])\nx = np.where(arr == 4)\n\n# Sorting Arrays\nprint(np.sort(arr))\n"
            },
            {
                "title": "Pandas",
                "filename": "02_Pandas.py",
                "description": "Pandas is a Python library used for working with data sets.",
                "code": "# Pandas Tutorial\n\"\"\"\nPandas is a Python library used for working with data sets.\nIt has functions for analyzing, cleaning, exploring, and manipulating data.\n\"\"\"\n\nimport pandas as pd\n\n# Series\na = [1, 7, 2]\nmyvar = pd.Series(a, index = [\"x\", \"y\", \"z\"])\nprint(myvar)\nprint(myvar[\"y\"])\n\n# DataFrames\ndata = {\n  \"calories\": [420, 380, 390],\n  \"duration\": [50, 40, 45]\n}\ndf = pd.DataFrame(data)\nprint(df)\n\n# Locate Row\nprint(df.loc[0])\nprint(df.loc[[0, 1]])\n\n# Read CSV (Example)\n# df = pd.read_csv('data.csv')\n\n# Read JSON (Example)\n# df = pd.read_json('data.json')\n\n# Analyzing DataFrames\nprint(df.head(10))\nprint(df.tail())\nprint(df.info())\n\n# Cleaning Data\n# df.dropna(inplace = True)\n# df.fillna(130, inplace = True)\n# df.drop_duplicates(inplace = True)\n\n# Correlations\n# print(df.corr())\n"
            },
            {
                "title": "Random",
                "filename": "02_Random.py",
                "description": "Generating random numbers, choices, and shuffling data.",
                "code": "# Python Modules - Random\n\"\"\"\nGenerating random numbers, choices, and shuffling data.\n\"\"\"\nimport random\n\n# Random Float (0.0 to 1.0)\nprint(f\"Random Float: {random.random()}\")\n\n# Random Integer (inclusive)\nprint(f\"Dice Roll: {random.randint(1, 6)}\")\n\n# Random Choice\ncolors = [\"Red\", \"Green\", \"Blue\", \"Yellow\"]\nprint(f\"Random Color: {random.choice(colors)}\")\n\n# Random Sample (Without replacement)\nprint(f\"Selection of 2: {random.sample(colors, 2)}\")\n\n# Shuffling a list\nrandom.shuffle(colors)\nprint(f\"Shuffled: {colors}\")\n"
            },
            {
                "title": "Django Intro",
                "filename": "03_Django_Intro.py",
                "description": "Django is a high-level Python web framework that encourages rapid development and clean, pragmatic design.",
                "code": "# Django Tutorial - Conceptual Overview\n\"\"\"\nDjango is a high-level Python web framework that encourages rapid development and clean, pragmatic design.\n\"\"\"\n\n# 1. Install Django\n# pip install django\n\n# 2. Create Project\n# django-admin startproject myworld\n\n# 3. Create App\n# python manage.py startapp members\n\n# 4. Standard Project Structure:\n\"\"\"\nmyworld/\n    manage.py\n    myworld/\n        __init__.py\n        settings.py\n        urls.py\n        asgi.py\n        wsgi.py\n    members/\n        migrations/\n        __init__.py\n        admin.py\n        apps.py\n        models.py\n        tests.py\n        views.py\n\"\"\"\n\n# 5. Simple View (views.py)\n\"\"\"\nfrom django.http import HttpResponse\n\ndef index(request):\n    return HttpResponse(\"Hello world!\")\n\"\"\"\n\n# 6. URL Mapping (urls.py)\n\"\"\"\nfrom django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path('members/', views.index, name='index'),\n]\n\"\"\"\n"
            },
            {
                "title": "Math",
                "filename": "03_Math.py",
                "description": "Mathematical constants and functions from the 'math' module.",
                "code": "# Python Modules - Math\n\"\"\"\nMathematical constants and functions from the 'math' module.\n\"\"\"\nimport math\n\nprint(f\"PI: {math.pi}\")\nprint(f\"Euler's Number: {math.e}\")\n\nprint(f\"Power (2^10): {math.pow(2, 10)}\")\nprint(f\"Square Root (144): {math.sqrt(144)}\")\n\nprint(f\"Ceil (4.2): {math.ceil(4.2)}\")\nprint(f\"Floor (4.8): {math.floor(4.8)}\")\n\nprint(f\"Factorial (5): {math.factorial(5)}\")\nprint(f\"Sin(90 degrees): {math.sin(math.radians(90))}\")\n"
            },
            {
                "title": "Requests",
                "filename": "04_Requests.py",
                "description": "Making HTTP requests to interact with web APIs.",
                "code": "# Python Modules - Requests\n\"\"\"\nMaking HTTP requests to interact with web APIs.\n(Requires 'requests' library: pip install requests)\n\"\"\"\nimport requests\n\ntry:\n    # Example: Getting public IP information\n    response = requests.get(\"https://api.ipify.org?format=json\", timeout=5)\n    \n    if response.status_code == 200:\n        data = response.json()\n        print(f\"Your Public IP: {data['ip']}\")\n    else:\n        print(f\"Request failed with status: {response.status_code}\")\nexcept Exception as e:\n    print(f\"Connection Error: {e}\")\n"
            },
            {
                "title": "OS Sys",
                "filename": "05_OS_Sys.py",
                "description": "Interacting with the operating system and built-in system parameters.",
                "code": "# Python Modules - OS and Sys\n\"\"\"\nInteracting with the operating system and built-in system parameters.\n\"\"\"\nimport os\nimport sys\n\n# System Parameters\nprint(f\"Platform: {sys.platform}\")\nprint(f\"Python Integrity Version: {sys.version}\")\n# print(f\"Command Line Arguments: {sys.argv}\")\n\n# OS Interaction\nprint(f\"Current Working Dir: {os.getcwd()}\")\nprint(f\"Environment Variables (PATH): {os.environ.get('PATH')[:50]}...\")\n\n# Listing files in home\n# print(os.listdir(os.path.expanduser(\"~\")))\n"
            }
        ]
    },
    {
        "name": "Data Visualization",
        "slug": "05_Matplotlib",
        "items": [
            {
                "title": "Line Plots",
                "filename": "01_Line_Plots.py",
                "description": "Example for Line Plots",
                "code": "# Matplotlib - Basic Line Plots\nimport matplotlib.pyplot as plt\nimport numpy as np\n\n# Data\nx = np.linspace(0, 10, 100)\ny = np.sin(x)\n\n# Plot\nplt.figure(figsize=(10, 6))\nplt.plot(x, y, label='Sine Wave', color='blue', linestyle='-', linewidth=2)\nplt.plot(x, np.cos(x), label='Cosine Wave', color='red', linestyle='--', linewidth=2)\n\n# Customization\nplt.title('Sine and Cosine Waves')\nplt.xlabel('Time')\nplt.ylabel('Amplitude')\nplt.legend()\nplt.grid(True)\n\n# Display\nplt.show()\n"
            },
            {
                "title": "Matplotlib",
                "filename": "01_Matplotlib.py",
                "description": "Matplotlib is a low level graph plotting library in python that serves as a visualization utility.",
                "code": "# Matplotlib Tutorial\n\"\"\"\nMatplotlib is a low level graph plotting library in python that serves as a visualization utility.\n\"\"\"\n\nimport matplotlib.pyplot as plt\nimport numpy as np\n\n# Pyplot\nxpoints = np.array([0, 6])\nypoints = np.array([0, 250])\n\nplt.plot(xpoints, ypoints)\n# plt.show() # Commented out to avoid blocking execution in non-GUI environment\n\n# Plotting without Line\nplt.plot(xpoints, ypoints, 'o')\n\n# Markers\nplt.plot(ypoints, marker = 'o')\n\n# Line Styling\nplt.plot(ypoints, linestyle = 'dotted')\n\n# Labels and Title\nplt.title(\"Sports Watch Data\")\nplt.xlabel(\"Average Pulse\")\nplt.ylabel(\"Calorie Burnage\")\n\n# Grid\nplt.grid()\n\n# Subplot\n#plot 1:\nx = np.array([0, 1, 2, 3])\ny = np.array([3, 8, 1, 10])\nplt.subplot(1, 2, 1)\nplt.plot(x,y)\n\n#plot 2:\nx = np.array([0, 1, 2, 3])\ny = np.array([10, 20, 30, 40])\nplt.subplot(1, 2, 2)\nplt.plot(x,y)\n\n# Scatter Plot\nplt.scatter(x, y)\n\n# Bars\nplt.bar(x, y)\n\n# Histograms\nx = np.random.normal(170, 10, 250)\nplt.hist(x)\n\n# Pie Charts\ny = np.array([35, 25, 25, 15])\nmylabels = [\"Apples\", \"Bananas\", \"Cherries\", \"Dates\"]\nplt.pie(y, labels = mylabels)\n"
            },
            {
                "title": "Scatter Plots",
                "filename": "02_Scatter_Plots.py",
                "description": "Example for Scatter Plots",
                "code": "# Matplotlib - Scatter Plots\nimport matplotlib.pyplot as plt\nimport numpy as np\n\n# Generate random data\nn = 50\nx = np.random.rand(n)\ny = np.random.rand(n)\ncolors = np.random.rand(n)\narea = (30 * np.random.rand(n))**2  # 0 to 15 point radii\n\nplt.figure(figsize=(10, 6))\nplt.scatter(x, y, s=area, c=colors, alpha=0.5, cmap='viridis')\n\nplt.title('Random Scatter Plot')\nplt.xlabel('X Axis')\nplt.ylabel('Y Axis')\nplt.colorbar(label='Color intensity')\nplt.show()\n"
            },
            {
                "title": "Bar Charts",
                "filename": "03_Bar_Charts.py",
                "description": "Example for Bar Charts",
                "code": "# Matplotlib - Bar Charts\nimport matplotlib.pyplot as plt\n\ncategories = ['Python', 'Java', 'C++', 'JavaScript', 'Rust']\nvalues = [95, 75, 60, 85, 90]\n\nplt.figure(figsize=(10, 6))\n\n# Vertical Bar Chart\nplt.bar(categories, values, color=['#3776ab', '#007396', '#00599c', '#f7df1e', '#dea584'])\n\nplt.title('Language Popularity')\nplt.xlabel('Programming Language')\nplt.ylabel('Score')\nplt.show()\n\n# Horizontal Bar Chart\nplt.figure(figsize=(10, 6))\nplt.barh(categories, values, color='skyblue')\nplt.title('Language Popularity (Horizontal)')\nplt.show()\n"
            },
            {
                "title": "Histograms",
                "filename": "04_Histograms.py",
                "description": "Example for Histograms",
                "code": "# Matplotlib - Histograms\nimport matplotlib.pyplot as plt\nimport numpy as np\n\n# Generate normal distribution data\ndata = np.random.randn(1000)\n\nplt.figure(figsize=(10, 6))\nplt.hist(data, bins=30, color='purple', edgecolor='black', alpha=0.7)\n\nplt.title('Normal Distribution Histogram')\nplt.xlabel('Value')\nplt.ylabel('Frequency')\nplt.grid(axis='y', alpha=0.3)\nplt.show()\n"
            },
            {
                "title": "Pie Charts",
                "filename": "05_Pie_Charts.py",
                "description": "Example for Pie Charts",
                "code": "# Matplotlib - Pie Charts\nimport matplotlib.pyplot as plt\n\nlabels = 'Python', 'Java', 'C++', 'Ruby'\nsizes = [45, 30, 15, 10]\nexplode = (0.1, 0, 0, 0)  # only \"explode\" the 1st slice (Python)\n\nfig, ax = plt.subplots(figsize=(8, 8))\nax.pie(sizes, explode=explode, labels=labels, autopct='%1.1f%%',\n        shadow=True, startangle=90, colors=['#3776ab', '#f8981d', '#00599c', '#cc342d'])\n\nax.axis('equal')  # Equal aspect ratio ensures that pie is drawn as a circle.\nplt.title('Programming Language Market Share')\nplt.show()\n"
            },
            {
                "title": "Subplots",
                "filename": "06_Subplots.py",
                "description": "Example for Subplots",
                "code": "# Matplotlib - Subplots\nimport matplotlib.pyplot as plt\nimport numpy as np\n\nx = np.linspace(0, 10, 100)\n\nfig, axs = plt.subplots(2, 2, figsize=(12, 10))\n\n# Top Left\naxs[0, 0].plot(x, np.sin(x), 'tab:blue')\naxs[0, 0].set_title('Sine')\n\n# Top Right\naxs[0, 1].plot(x, np.cos(x), 'tab:orange')\naxs[0, 1].set_title('Cosine')\n\n# Bottom Left\naxs[1, 0].plot(x, np.tan(x), 'tab:green')\naxs[1, 0].set_title('Tangent')\naxs[1, 0].set_ylim(-5, 5)\n\n# Bottom Right\naxs[1, 1].plot(x, np.exp(x/5), 'tab:red')\naxs[1, 1].set_title('Exponential')\n\nfor ax in axs.flat:\n    ax.set(xlabel='x-axis', ylabel='y-axis')\n    ax.label_outer() # Hide x labels and tick labels for top plots and y ticks for right plots.\n\nplt.tight_layout()\nplt.show()\n"
            },
            {
                "title": "Heatmaps",
                "filename": "07_Heatmaps.py",
                "description": "Example for Heatmaps",
                "code": "# Matplotlib - Heatmaps\nimport matplotlib.pyplot as plt\nimport numpy as np\n\n# Create data\ndata = np.random.rand(10, 10)\n\nplt.figure(figsize=(8, 6))\nheatmap = plt.imshow(data, cmap='hot', interpolation='nearest')\n\nplt.colorbar(heatmap)\nplt.title('2D Matrix Heatmap')\nplt.show()\n"
            },
            {
                "title": "3D Plots",
                "filename": "08_3D_Plots.py",
                "description": "Example for 3D Plots",
                "code": "# Matplotlib - 3D Surface Plots\nimport matplotlib.pyplot as plt\nimport numpy as np\nfrom matplotlib import cm\n\nfig = plt.figure(figsize=(12, 8))\nax = fig.add_subplot(111, projection='3d')\n\n# Data\nX = np.arange(-5, 5, 0.25)\nY = np.arange(-5, 5, 0.25)\nX, Y = np.meshgrid(X, Y)\nR = np.sqrt(X**2 + Y**2)\nZ = np.sin(R)\n\n# Plot the surface.\nsurf = ax.plot_surface(X, Y, Z, cmap=cm.coolwarm,\n                       linewidth=0, antialiased=False)\n\n# Add a color bar which maps values to colors.\nfig.colorbar(surf, shrink=0.5, aspect=5)\n\nplt.title('3D Sine Wave Surface')\nplt.show()\n"
            },
            {
                "title": "Annotations",
                "filename": "09_Annotations.py",
                "description": "Example for Annotations",
                "code": "# Matplotlib - Annotations and Legends\nimport matplotlib.pyplot as plt\nimport numpy as np\n\nx = np.linspace(0, 10, 100)\ny = np.exp(x/3)\n\nplt.figure(figsize=(10, 6))\nplt.plot(x, y, label='Growth Curve')\n\n# Annotating a specific point\nplt.annotate('Exponential Jump', xy=(8, 14), xytext=(4, 20),\n             arrowprops=dict(facecolor='black', shrink=0.05))\n\nplt.title('Graph with Annotations')\nplt.legend(loc='upper left', frameon=True, shadow=True, borderpad=1)\nplt.show()\n"
            },
            {
                "title": "Styling Themes",
                "filename": "10_Styling_Themes.py",
                "description": "Example for Styling Themes",
                "code": "# Matplotlib - Styling and Themes\nimport matplotlib.pyplot as plt\nimport numpy as np\n\n# Using a built-in style\nplt.style.use('ggplot') # Use 'dark_background', 'seaborn', or 'fivethirtyeight'\n\nx = np.linspace(0, 10, 100)\n\nplt.figure(figsize=(10, 6))\nplt.plot(x, np.sin(x), label='Sine')\nplt.plot(x, np.cos(x), label='Cosine')\n\nplt.title('Plot with ggplot Styling')\nplt.legend()\nplt.show()\n"
            },
            {
                "title": "Step Stem Plots",
                "filename": "11_Step_Stem_Plots.py",
                "description": "Example for Step Stem Plots",
                "code": "# Matplotlib - Step Plots and Stems\nimport matplotlib.pyplot as plt\nimport numpy as np\n\nx = np.linspace(0.1, 2 * np.pi, 10)\ny = np.cos(x)\n\nplt.figure(figsize=(12, 5))\n\n# Step Plot\nplt.subplot(1, 2, 1)\nplt.step(x, y, where='mid', label='Step-Mid')\nplt.title('Step Plot')\n\n# Stem Plot\nplt.subplot(1, 2, 2)\nplt.stem(x, y, label='Stem')\nplt.title('Stem Plot')\n\nplt.show()\n"
            }
        ]
    },
    {
        "name": "Data Structures & Algorithms",
        "slug": "07_DSA",
        "items": [
            {
                "title": "DSA Basics",
                "filename": "01_DSA_Basics.py",
                "description": "Essential DSA implementation in Python.",
                "code": "# Python Data Structures and Algorithms (DSA)\n\"\"\"\nEssential DSA implementation in Python.\n\"\"\"\n\n# Stack (Last In First Out)\nstack = []\nstack.append('a')\nstack.append('b')\nstack.append('c')\nprint(\"Initial stack:\", stack)\nprint(\"Pop:\", stack.pop())\n\n# Queue (First In First Out)\nfrom collections import deque\nqueue = deque([\"Eric\", \"John\", \"Michael\"])\nqueue.append(\"Terry\")\nprint(\"Initial queue:\", queue)\nprint(\"Popleft:\", queue.popleft())\n\n# Linked List (Simple Implementation)\nclass Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None\n\nclass LinkedList:\n    def __init__(self):\n        self.head = None\n\n# Binary Search\ndef binary_search(arr, low, high, x):\n    if high >= low:\n        mid = (high + low) // 2\n        if arr[mid] == x:\n            return mid\n        elif arr[mid] > x:\n            return binary_search(arr, low, mid - 1, x)\n        else:\n            return binary_search(arr, mid + 1, high, x)\n    else:\n        return -1\n\n# Bubble Sort\ndef bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n-i-1):\n            if arr[j] > arr[j+1]:\n                arr[j], arr[j+1] = arr[j+1], arr[j]\n\n# Merge Sort\ndef merge_sort(arr):\n    if len(arr) > 1:\n        mid = len(arr)//2\n        L = arr[:mid]\n        R = arr[mid:]\n        merge_sort(L)\n        merge_sort(R)\n        i = j = k = 0\n        while i < len(L) and j < len(R):\n            if L[i] < R[j]:\n                arr[k] = L[i]\n                i += 1\n            else:\n                arr[k] = R[j]\n                j += 1\n            k += 1\n        while i < len(L):\n            arr[k] = L[i]\n            i += 1\n            k += 1\n        while j < len(R):\n            arr[k] = R[j]\n            j += 1\n            k += 1\n"
            },
            {
                "title": "Trees Graphs",
                "filename": "02_Trees_Graphs.py",
                "description": "Implementation of Trees and Graphs in Python.",
                "code": "# Python DSA - Trees and Graphs\n\"\"\"\nImplementation of Trees and Graphs in Python.\n\"\"\"\n\n# Binary Tree Node\nclass Node:\n    def __init__(self, key):\n        self.left = None\n        self.right = None\n        self.val = key\n\n# Traverse Preorder\ndef printPreorder(root):\n    if root:\n        print(root.val)\n        printPreorder(root.left)\n        printPreorder(root.right)\n\n# Binary Search Tree (BST)\ndef insert(root, key):\n    if root is None:\n        return Node(key)\n    else:\n        if root.val == key:\n            return root\n        elif root.val < key:\n            root.right = insert(root.right, key)\n        else:\n            root.left = insert(root.left, key)\n    return root\n\n# Graph (Adjacency List)\nclass Graph:\n    def __init__(self, edges, n):\n        self.adjList = [[] for _ in range(n)]\n        for (src, dest) in edges:\n            self.adjList[src].append(dest)\n\n# Simple Tree Usage\nroot = Node(1)\nroot.left = Node(2)\nroot.right = Node(3)\nroot.left.left = Node(4)\nprint(\"Preorder traversal of binary tree is:\")\nprintPreorder(root)\n"
            },
            {
                "title": "Advanced Algos",
                "filename": "03_Advanced_Algos.py",
                "description": "Implementation of advanced sorting and hash tables in Python.",
                "code": "# Python Data Structures and Algorithms (DSA) - Sorting and Hashing\n\"\"\"\nImplementation of advanced sorting and hash tables in Python.\n\"\"\"\n\n# Quick Sort\ndef quick_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    pivot = arr[len(arr) // 2]\n    left = [x for x in arr if x < pivot]\n    middle = [x for x in arr if x == pivot]\n    right = [x for x in arr if x > pivot]\n    return quick_sort(left) + middle + quick_sort(right)\n\n# Selection Sort\ndef selection_sort(arr):\n    for i in range(len(arr)):\n        min_idx = i\n        for j in range(i+1, len(arr)):\n            if arr[min_idx] > arr[j]:\n                min_idx = j\n        arr[i], arr[min_idx] = arr[min_idx], arr[i]\n    return arr\n\n# Hash Table (Simple Implementation)\nclass HashTable:\n    def __init__(self, size):\n        self.size = size\n        self.table = [[] for _ in range(size)]\n\n    def _hash(self, key):\n        return hash(key) % self.size\n\n    def insert(self, key, value):\n        hash_key = self._hash(key)\n        for kvp in self.table[hash_key]:\n            if kvp[0] == key:\n                kvp[1] = value\n                return\n        self.table[hash_key].append([key, value])\n\n    def get(self, key):\n        hash_key = self._hash(key)\n        for kvp in self.table[hash_key]:\n            if kvp[0] == key:\n                return kvp[1]\n        return None\n\n# Test Algorithms\ndata = [64, 34, 25, 12, 22, 11, 90]\nprint(f\"Original: {data}\")\nprint(f\"Quick Sorted: {quick_sort(data)}\")\nprint(f\"Selection Sorted: {selection_sort(data.copy())}\")\n\nh = HashTable(10)\nh.insert('name', 'Antigravity')\nprint(f\"Hash Table Search: {h.get('name')}\")\n"
            },
            {
                "title": "Heaps",
                "filename": "04_Heaps.py",
                "description": "Implementation of Max-Heap and Min-Heap using the heapq module and custom classes.",
                "code": "# Python DSA - Heaps\n\"\"\"\nImplementation of Max-Heap and Min-Heap using the heapq module and custom classes.\n\"\"\"\n\nimport heapq\n\n# 1. Using heapq (Min-Heap by default)\nmin_heap = []\nheapq.heappush(min_heap, 10)\nheapq.heappush(min_heap, 1)\nheapq.heappush(min_heap, 5)\n\nprint(f\"Min-Heap: {min_heap}\")\nprint(f\"Smallest element: {heapq.heappop(min_heap)}\")\n\n# 2. Max-Heap using heapq (negative values)\nmax_heap = []\nheapq.heappush(max_heap, -10)\nheapq.heappush(max_heap, -1)\nheapq.heappush(max_heap, -5)\n\nprint(f\"Max-Heap (stored as negative): {max_heap}\")\nprint(f\"Largest element: {-heapq.heappop(max_heap)}\")\n\n# 3. Custom Heap Implementation\nclass MinHeap:\n    def __init__(self):\n        self.heap = []\n\n    def push(self, val):\n        self.heap.append(val)\n        self._bubble_up(len(self.heap) - 1)\n\n    def pop(self):\n        if len(self.heap) == 0: return None\n        if len(self.heap) == 1: return self.heap.pop()\n        \n        root = self.heap[0]\n        self.heap[0] = self.heap.pop()\n        self._bubble_down(0)\n        return root\n\n    def _bubble_up(self, index):\n        parent = (index - 1) // 2\n        if index > 0 and self.heap[index] < self.heap[parent]:\n            self.heap[index], self.heap[parent] = self.heap[parent], self.heap[index]\n            self._bubble_up(parent)\n\n    def _bubble_down(self, index):\n        smallest = index\n        left = 2 * index + 1\n        right = 2 * index + 2\n\n        if left < len(self.heap) and self.heap[left] < self.heap[smallest]:\n            smallest = left\n        if right < len(self.heap) and self.heap[right] < self.heap[smallest]:\n            smallest = right\n\n        if smallest != index:\n            self.heap[index], self.heap[smallest] = self.heap[smallest], self.heap[index]\n            self._bubble_down(smallest)\n\ncustom_heap = MinHeap()\ncustom_heap.push(3)\ncustom_heap.push(1)\ncustom_heap.push(2)\nprint(f\"Custom Heap Pop: {custom_heap.pop()}\")\n"
            },
            {
                "title": "Searching Algos",
                "filename": "05_Searching_Algos.py",
                "description": "Implementation of various searching techniques.",
                "code": "# Python DSA - Searching Algorithms\n\"\"\"\nImplementation of various searching techniques.\n\"\"\"\n\n# Linear Search\ndef linear_search(arr, x):\n    for i in range(len(arr)):\n        if arr[i] == x:\n            return i\n    return -1\n\n# Binary Search (Iterative)\ndef binary_search_iterative(arr, x):\n    low = 0\n    high = len(arr) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if arr[mid] == x:\n            return mid\n        elif arr[mid] < x:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1\n\n# Jump Search\nimport math\ndef jump_search(arr, x):\n    n = len(arr)\n    step = int(math.sqrt(n))\n    prev = 0\n    while arr[min(step, n) - 1] < x:\n        prev = step\n        step += int(math.sqrt(n))\n        if prev >= n:\n            return -1\n    while arr[prev] < x:\n        prev += 1\n        if prev == min(step, n):\n            return -1\n    if arr[prev] == x:\n        return prev\n    return -1\n\n# Test\narr = [1, 3, 5, 7, 9, 11, 13, 15]\nprint(f\"Array: {arr}\")\nprint(f\"Binary Search (7): {binary_search_iterative(arr, 7)}\")\nprint(f\"Jump Search (13): {jump_search(arr, 13)}\")\n"
            },
            {
                "title": "Linear DSA Advanced",
                "filename": "06_Linear_DSA_Advanced.py",
                "description": "Implementation of Circular Linked List and Doubly Linked List.",
                "code": "# Python DSA - Advanced Linear Structures\n\"\"\"\nImplementation of Circular Linked List and Doubly Linked List.\n\"\"\"\n\nclass Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None\n        self.prev = None\n\n# 1. Doubly Linked List\nclass DoublyLinkedList:\n    def __init__(self):\n        self.head = None\n\n    def append(self, data):\n        new_node = Node(data)\n        if not self.head:\n            self.head = new_node\n            return\n        last = self.head\n        while last.next:\n            last = last.next\n        last.next = new_node\n        new_node.prev = last\n\n    def display_forward(self):\n        curr = self.head\n        elements = []\n        while curr:\n            elements.append(curr.data)\n            curr = curr.next\n        print(\"Forward:\", \" <-> \".join(map(str, elements)))\n\n# 2. Circular Linked List\nclass CircularLinkedList:\n    def __init__(self):\n        self.head = None\n\n    def append(self, data):\n        new_node = Node(data)\n        if not self.head:\n            self.head = new_node\n            new_node.next = self.head\n            return\n        curr = self.head\n        while curr.next != self.head:\n            curr = curr.next\n        curr.next = new_node\n        new_node.next = self.head\n\n    def display(self):\n        if not self.head: return\n        curr = self.head\n        elements = [curr.data]\n        while curr.next != self.head:\n            curr = curr.next\n            elements.append(curr.data)\n        print(\"Circular:\", \" -> \".join(map(str, elements)) + \" -> (HEAD)\")\n\n# Test\ndll = DoublyLinkedList()\ndll.append(10)\ndll.append(20)\ndll.display_forward()\n\ncll = CircularLinkedList()\ncll.append(1)\ncll.append(2)\ncll.append(3)\ncll.display()\n"
            },
            {
                "title": "Sorting Extra",
                "filename": "07_Sorting_Extra.py",
                "description": "Implementation of Insertion Sort, Counting Sort, and Radix Sort.",
                "code": "# Python DSA - Extra Sorting Algorithms\n\"\"\"\nImplementation of Insertion Sort, Counting Sort, and Radix Sort.\n\"\"\"\n\n# 1. Insertion Sort\ndef insertion_sort(arr):\n    for i in range(1, len(arr)):\n        key = arr[i]\n        j = i - 1\n        while j >= 0 and key < arr[j]:\n            arr[j + 1] = arr[j]\n            j -= 1\n        arr[j + 1] = key\n    return arr\n\n# 2. Counting Sort (for non-negative integers)\ndef counting_sort(arr):\n    max_val = max(arr)\n    count = [0] * (max_val + 1)\n    output = [0] * len(arr)\n    \n    for x in arr:\n        count[x] += 1\n    \n    for i in range(1, len(count)):\n        count[i] += count[i-1]\n        \n    for i in range(len(arr)-1, -1, -1):\n        output[count[arr[i]] - 1] = arr[i]\n        count[arr[i]] -= 1\n    return output\n\n# Test\ndata = [12, 11, 13, 5, 6]\nprint(f\"Original: {data}\")\nprint(f\"Insertion Sorted: {insertion_sort(data.copy())}\")\n\ndata2 = [4, 2, 2, 8, 3, 3, 1]\nprint(f\"Original 2: {data2}\")\nprint(f\"Counting Sorted: {counting_sort(data2)}\")\n"
            },
            {
                "title": "Tree Advanced",
                "filename": "08_Tree_Advanced.py",
                "description": "Implementation of Tree Traversals (Inorder, Preorder, Postorder) and Level Order.",
                "code": "# Python DSA - Advanced Tree Algorithms\n\"\"\"\nImplementation of Tree Traversals (Inorder, Preorder, Postorder) and Level Order.\n\"\"\"\n\nclass Node:\n    def __init__(self, key):\n        self.left = None\n        self.right = None\n        self.val = key\n\n# Traversals\ndef printInorder(root):\n    if root:\n        printInorder(root.left)\n        print(root.val, end=\" \")\n        printInorder(root.right)\n\ndef printPreorder(root):\n    if root:\n        print(root.val, end=\" \")\n        printPreorder(root.left)\n        printPreorder(root.right)\n\ndef printPostorder(root):\n    if root:\n        printPostorder(root.left)\n        printPostorder(root.right)\n        print(root.val, end=\" \")\n\n# Level Order Traversal (BFS)\nfrom collections import deque\ndef printLevelOrder(root):\n    if root is None: return\n    queue = deque([root])\n    while queue:\n        node = queue.popleft()\n        print(node.val, end=\" \")\n        if node.left: queue.append(node.left)\n        if node.right: queue.append(node.right)\n\n# Test\nroot = Node(1)\nroot.left = Node(2)\nroot.right = Node(3)\nroot.left.left = Node(4)\nroot.left.right = Node(5)\n\nprint(\"Inorder traversal:\")\nprintInorder(root)\nprint(\"\\nLevel Order (BFS):\")\nprintLevelOrder(root)\n"
            },
            {
                "title": "Dynamic Programming",
                "filename": "09_Dynamic_Programming.py",
                "description": "Implementation of common Dynamic Programming problems: Fibonacci and 0/1 Knapsack.",
                "code": "# Python DSA - Dynamic Programming\n\"\"\"\nImplementation of common Dynamic Programming problems: Fibonacci and 0/1 Knapsack.\n\"\"\"\n\n# 1. Fibonacci (Memoization)\nmemo = {}\ndef fib_memo(n):\n    if n in memo: return memo[n]\n    if n <= 1: return n\n    memo[n] = fib_memo(n-1) + fib_memo(n-2)\n    return memo[n]\n\n# 2. Fibonacci (Tabulation)\ndef fib_tab(n):\n    if n <= 1: return n\n    table = [0] * (n + 1)\n    table[1] = 1\n    for i in range(2, n + 1):\n        table[i] = table[i-1] + table[i-2]\n    return table[n]\n\n# 3. 0/1 Knapsack Problem (Recursive with Memoization)\ndef knapsack(W, wt, val, n, t):\n    if n == 0 or W == 0:\n        return 0\n    if t[n][W] != -1:\n        return t[n][W]\n    \n    if wt[n-1] <= W:\n        t[n][W] = max(val[n-1] + knapsack(W-wt[n-1], wt, val, n-1, t), \n                      knapsack(W, wt, val, n-1, t))\n        return t[n][W]\n    else:\n        t[n][W] = knapsack(W, wt, val, n-1, t)\n        return t[n][W]\n\n# Test\nprint(f\"Fibonacci Memo (10): {fib_memo(10)}\")\nprint(f\"Fibonacci Tab (10): {fib_tab(10)}\")\n\nval = [60, 100, 120]\nwt = [10, 20, 30]\nW = 50\nn = len(val)\nt = [[-1 for _ in range(W + 1)] for _ in range(n + 1)]\nprint(f\"Knapsack Max Value: {knapsack(W, wt, val, n, t)}\")\n"
            },
            {
                "title": "Graph Algorithms",
                "filename": "10_Graph_Algorithms.py",
                "description": "Implementation of Depth First Search (DFS) and Breadth First Search (BFS).",
                "code": "# Python DSA - Graph Algorithms\n\"\"\"\nImplementation of Depth First Search (DFS) and Breadth First Search (BFS).\n\"\"\"\n\nfrom collections import deque\n\nclass Graph:\n    def __init__(self):\n        self.adj = {}\n\n    def add_edge(self, u, v):\n        if u not in self.adj: self.adj[u] = []\n        if v not in self.adj: self.adj[v] = []\n        self.adj[u].append(v)\n        self.adj[v].append(u) # For undirected graph\n\n    # BFS traversal\n    def bfs(self, start_node):\n        visited = set()\n        queue = deque([start_node])\n        visited.add(start_node)\n        \n        print(\"BFS:\", end=\" \")\n        while queue:\n            curr = queue.popleft()\n            print(curr, end=\" \")\n            for neighbor in self.adj.get(curr, []):\n                if neighbor not in visited:\n                    visited.add(neighbor)\n                    queue.append(neighbor)\n        print()\n\n    # DFS traversal\n    def dfs(self, start_node, visited=None):\n        if visited is None: \n            visited = set()\n            print(\"DFS:\", end=\" \")\n        \n        visited.add(start_node)\n        print(start_node, end=\" \")\n        \n        for neighbor in self.adj.get(start_node, []):\n            if neighbor not in visited:\n                self.dfs(neighbor, visited)\n\n# Test\ng = Graph()\ng.add_edge(0, 1)\ng.add_edge(0, 2)\ng.add_edge(1, 2)\ng.add_edge(2, 3)\ng.add_edge(3, 3)\n\ng.bfs(0)\ng.dfs(0)\n"
            },
            {
                "title": "Backtracking",
                "filename": "11_Backtracking.py",
                "description": "Implementation of N-Queens problem using backtracking.",
                "code": "# Python DSA - Backtracking\n\"\"\"\nImplementation of N-Queens problem using backtracking.\n\"\"\"\n\ndef is_safe(board, row, col, n):\n    # Check this row on left side\n    for i in range(col):\n        if board[row][i] == 1:\n            return False\n\n    # Check upper diagonal on left side\n    for i, j in zip(range(row, -1, -1), range(col, -1, -1)):\n        if board[i][j] == 1:\n            return False\n\n    # Check lower diagonal on left side\n    for i, j in zip(range(row, n, 1), range(col, -1, -1)):\n        if board[i][j] == 1:\n            return False\n\n    return True\n\ndef solve_n_queens_util(board, col, n):\n    if col >= n:\n        return True\n\n    for i in range(n):\n        if is_safe(board, i, col, n):\n            board[i][col] = 1\n            if solve_n_queens_util(board, col + 1, n):\n                return True\n            board[i][col] = 0 # Backtrack\n\n    return False\n\ndef solve_n_queens(n):\n    board = [[0 for _ in range(n)] for _ in range(n)]\n    if not solve_n_queens_util(board, 0, n):\n        print(\"Solution does not exist\")\n        return False\n    \n    print(f\"Solution for {n}-Queens:\")\n    for row in board:\n        print(row)\n    return True\n\n# Test\nsolve_n_queens(4)\n"
            },
            {
                "title": "Greedy Algorithms",
                "filename": "12_Greedy_Algorithms.py",
                "description": "Implementation of Fractional Knapsack problem using a greedy approach.",
                "code": "# Python DSA - Greedy Algorithms\n\"\"\"\nImplementation of Fractional Knapsack problem using a greedy approach.\n\"\"\"\n\nclass Item:\n    def __init__(self, value, weight):\n        self.value = value\n        self.weight = weight\n        self.ratio = value / weight\n\ndef fractional_knapsack(W, items):\n    # Sort items based on value/weight ratio in descending order\n    items.sort(key=lambda x: x.ratio, reverse=True)\n    \n    total_value = 0.0\n    for item in items:\n        if item.weight <= W:\n            W -= item.weight\n            total_value += item.value\n        else:\n            total_value += item.value * (W / item.weight)\n            break\n    return total_value\n\n# Test\nitems = [Item(60, 10), Item(100, 20), Item(120, 30)]\nW = 50\nprint(f\"Max value in Fractional Knapsack: {fractional_knapsack(W, items)}\")\n"
            }
        ]
    },
    {
        "name": "Database Integration",
        "slug": "08_Databases",
        "items": [
            {
                "title": "MySQL",
                "filename": "01_MySQL.py",
                "description": "Python can be used in database applications.",
                "code": "# MySQL Tutorial\n\"\"\"\nPython can be used in database applications.\nOne of the most popular databases is MySQL.\nTo install: pip install mysql-connector-python\n\"\"\"\n\nimport mysql.connector\n\n# Create Connection (Example)\n\"\"\"\nmydb = mysql.connector.connect(\n  host=\"localhost\",\n  user=\"yourusername\",\n  password=\"yourpassword\"\n)\n\"\"\"\n\n# Create Database\n\"\"\"\nmycursor = mydb.cursor()\nmycursor.execute(\"CREATE DATABASE mydatabase\")\n\"\"\"\n\n# Create Table\n\"\"\"\nmycursor.execute(\"CREATE TABLE customers (name VARCHAR(255), address VARCHAR(255))\")\n\"\"\"\n\n# Insert Into Table\n\"\"\"\nsql = \"INSERT INTO customers (name, address) VALUES (%s, %s)\"\nval = (\"John\", \"Highway 21\")\nmycursor.execute(sql, val)\nmydb.commit()\n\"\"\"\n\n# Select\n\"\"\"\nmycursor.execute(\"SELECT * FROM customers\")\nmyresult = mycursor.fetchall()\nfor x in myresult:\n  print(x)\n\"\"\"\n\n# Where\n\"\"\"\nsql = \"SELECT * FROM customers WHERE address ='Park Lane 38'\"\nmycursor.execute(sql)\n\"\"\"\n\n# Order By\n\"\"\"\nsql = \"SELECT * FROM customers ORDER BY name\"\nmycursor.execute(sql)\n\"\"\"\n\n# Delete\n\"\"\"\nsql = \"DELETE FROM customers WHERE address = 'Mountain 21'\"\nmycursor.execute(sql)\nmydb.commit()\n\"\"\"\n\n# Update\n\"\"\"\nsql = \"UPDATE customers SET address = 'Canyon 123' WHERE address = 'Valley 345'\"\nmycursor.execute(sql)\nmydb.commit()\n\"\"\"\n"
            },
            {
                "title": "SQLite Basics",
                "filename": "01_SQLite_Basics.py",
                "description": "Example for SQLite Basics",
                "code": "# Databases - SQLite Basics\nimport sqlite3\n\n# Connect to a database (creates it if not exists)\nconn = sqlite3.connect('example.db')\ncursor = conn.cursor()\n\n# Create table\ncursor.execute('''\n    CREATE TABLE IF NOT EXISTS users (\n        id INTEGER PRIMARY KEY AUTOINCREMENT,\n        name TEXT NOT NULL,\n        email TEXT UNIQUE,\n        age INTEGER\n    )\n''')\n\n# Insert data\ntry:\n    cursor.execute(\"INSERT INTO users (name, email, age) VALUES ('Alice', 'alice@example.com', 25)\")\n    cursor.execute(\"INSERT INTO users (name, email, age) VALUES ('Bob', 'bob@example.com', 30)\")\n    conn.commit()\nexcept sqlite3.IntegrityError:\n    print(\"User already exists.\")\n\n# Query data\ncursor.execute(\"SELECT * FROM users\")\nprint(\"--- All Users ---\")\nfor row in cursor.fetchall():\n    print(row)\n\n# Update\ncursor.execute(\"UPDATE users SET age = 26 WHERE name = 'Alice'\")\nconn.commit()\n\n# Close connection\nconn.close()\nprint(\"\\nSQLite Operations Completed.\")\n"
            },
            {
                "title": "MongoDB",
                "filename": "02_MongoDB.py",
                "description": "MongoDB stores data in collections and documents.",
                "code": "# MongoDB Tutorial\n\"\"\"\nMongoDB stores data in collections and documents.\nTo install: pip install pymongo\n\"\"\"\n\nimport pymongo\n\n# Create Connection\n# myclient = pymongo.MongoClient(\"mongodb://localhost:27011/\")\n\n# Create Database\n# mydb = myclient[\"mydatabase\"]\n\n# Create Collection\n# mycol = mydb[\"customers\"]\n\n# Insert\n# mydict = { \"name\": \"John\", \"address\": \"Highway 37\" }\n# x = mycol.insert_one(mydict)\n\n# Find\n# x = mycol.find_one()\n# for x in mycol.find():\n#   print(x)\n\n# Query\n# myquery = { \"address\": \"Park Lane 38\" }\n# mydoc = mycol.find(myquery)\n\n# Sort\n# mydoc = mycol.find().sort(\"name\")\n\n# Delete\n# myquery = { \"address\": \"Mountain 21\" }\n# mycol.delete_one(myquery)\n\n# Update\n# myquery = { \"address\": \"Valley 345\" }\n# newvalues = { \"$set\": { \"address\": \"Canyon 123\" } }\n# mycol.update_one(myquery, newvalues)\n"
            },
            {
                "title": "MySQL MariaDB",
                "filename": "02_MySQL_MariaDB.py",
                "description": "Note: Requires 'mysql-connector-python' or 'pymysql'",
                "code": "# Databases - MySQL / MariaDB\n\"\"\"\nNote: Requires 'mysql-connector-python' or 'pymysql'\npip install mysql-connector-python\n\"\"\"\n# import mysql.connector\n\n# try:\n#     db = mysql.connector.connect(\n#         host=\"localhost\",\n#         user=\"yourusername\",\n#         password=\"yourpassword\",\n#         database=\"yourdatabase\"\n#     )\n#     cursor = db.cursor()\n#     cursor.execute(\"SELECT VERSION()\")\n#     print(f\"Database version: {cursor.fetchone()}\")\n# except Exception as e:\n#     print(f\"Error connecting to MySQL: {e}\")\n\nprint(\"MySQL/MariaDB Example: Uses external drivers to connect to structured SQL servers.\")\n"
            },
            {
                "title": "MongoDB",
                "filename": "03_MongoDB.py",
                "description": "Note: Requires 'pymongo' library.",
                "code": "# Databases - MongoDB (NoSQL)\n\"\"\"\nNote: Requires 'pymongo' library.\npip install pymongo\n\"\"\"\n# from pymongo import MongoClient\n\n# # Connect to Local MongoDB\n# try:\n#     client = MongoClient('mongodb://localhost:27017/')\n#     db = client['test_database']\n#     collection = db['users']\n    \n#     # Insert Document\n#     user_data = {\"name\": \"Charlie\", \"skills\": [\"Python\", \"SQL\"], \"active\": True}\n#     collection.insert_one(user_data)\n    \n#     # Find Document\n#     for user in collection.find({\"name\": \"Charlie\"}):\n#         print(user)\n# except Exception as e:\n#     print(f\"Error connecting to MongoDB: {e}\")\n\nprint(\"MongoDB Example: Document-oriented NoSQL database.\")\n"
            },
            {
                "title": "PostgreSQL",
                "filename": "04_PostgreSQL.py",
                "description": "Note: Requires 'psycopg2' or 'pg8000'",
                "code": "# Databases - PostgreSQL\n\"\"\"\nNote: Requires 'psycopg2' or 'pg8000'\npip install psycopg2-binary\n\"\"\"\n# import psycopg2\n\n# try:\n#     conn = psycopg2.connect(\n#         database=\"your_db\", user='postgres', password='password', host='127.0.0.1', port='5432'\n#     )\n#     print(\"PostgreSQL connection success.\")\n# except Exception as e:\n#     print(f\"Error: {e}\")\n\nprint(\"PostgreSQL Example: Advanced open-source relational database.\")\n"
            },
            {
                "title": "SQLAlchemy ORM",
                "filename": "05_SQLAlchemy_ORM.py",
                "description": "SQLAlchemy is an Object Relational Mapper (ORM) that lets you interact with databases using Python classes.",
                "code": "# Databases - SQLAlchemy ORM\n\"\"\"\nSQLAlchemy is an Object Relational Mapper (ORM) that lets you interact with databases using Python classes.\npip install sqlalchemy\n\"\"\"\nfrom sqlalchemy import create_all, Column, Integer, String, create_engine\nfrom sqlalchemy.ext.declarative import declarative_base\nfrom sqlalchemy.orm import sessionmaker\n\nBase = declarative_base()\n\nclass Product(Base):\n    __tablename__ = 'products'\n    id = Column(Integer, primary_key=True)\n    name = Column(String)\n    price = Column(Integer)\n\n# SQLite engine for demonstration\nengine = create_engine('sqlite:///shop.db')\nBase.metadata.create_all(engine)\n\nSession = sessionmaker(bind=engine)\nsession = Session()\n\n# Add Product\nnew_product = Product(name='Laptop', price=1200)\nsession.add(new_product)\nsession.commit()\n\n# Query\nproducts = session.query(Product).all()\nfor p in products:\n    print(f\"Product: {p.name} | Price: ${p.price}\")\n\nprint(\"\\nSQLAlchemy ORM: Mapped Class objects to Database rows.\")\n"
            },
            {
                "title": "Redis",
                "filename": "06_Redis.py",
                "description": "Note: Requires 'redis' library and a running redis server.",
                "code": "# Databases - Redis (Key-Value Store)\n\"\"\"\nNote: Requires 'redis' library and a running redis server.\npip install redis\n\"\"\"\n# import redis\n\n# r = redis.Redis(host='localhost', port=6379, db=0)\n\n# # Set Key\n# r.set('my_key', 'Hello Redis')\n\n# # Get Key\n# value = r.get('my_key')\n# print(f\"Redis Value: {value.decode('utf-8')}\")\n\n# # Setting with expiration (in seconds)\n# r.setex('temp_token', 60, '12345')\n\nprint(\"Redis Example: High-performance, in-memory key-value database.\")\n"
            },
            {
                "title": "Firebase Firestore",
                "filename": "07_Firebase_Firestore.py",
                "description": "Note: Requires 'firebase-admin' library.",
                "code": "# Databases - Firebase Firestore\n\"\"\"\nNote: Requires 'firebase-admin' library.\npip install firebase-admin\n\"\"\"\n# import firebase_admin\n# from firebase_admin import credentials, firestore\n\n# # Initialize SDK\n# cred = credentials.Certificate(\"path/to/serviceAccountKey.json\")\n# firebase_admin.initialize_app(cred)\n\n# db = firestore.client()\n\n# # Add Data\n# doc_ref = db.collection('users').document('alovelace')\n# doc_ref.set({\n#     'first': 'Ada',\n#     'last': 'Lovelace',\n#     'born': 1815\n# })\n\n# # Read Data\n# users_ref = db.collection('users')\n# docs = users_ref.stream()\n\n# for doc in docs:\n#     print(f'{doc.id} => {doc.to_dict()}')\n\nprint(\"Firebase Example: Cloud-hosted NoSQL database by Google.\")\n"
            },
            {
                "title": "Cassandra",
                "filename": "08_Cassandra.py",
                "description": "Note: Requires 'cassandra-driver' library.",
                "code": "# Databases - Cassandra (Wide-Column)\n\"\"\"\nNote: Requires 'cassandra-driver' library.\npip install cassandra-driver\n\"\"\"\n# from cassandra.cluster import Cluster\n\n# try:\n#     cluster = Cluster(['127.0.0.1'])\n#     session = cluster.connect()\n#     session.set_keyspace('my_keyspace')\n    \n#     rows = session.execute('SELECT name, age FROM users')\n#     for row in rows:\n#         print(row.name, row.age)\n# except Exception as e:\n#     print(f\"Connection failed: {e}\")\n\nprint(\"Cassandra Example: Distributed NoSQL database for large amounts of data.\")\n"
            }
        ]
    },
    {
        "name": "Machine Learning",
        "slug": "08_Machine_Learning",
        "items": [
            {
                "title": "Linear Regression",
                "filename": "01_Linear_Regression.py",
                "description": "Example for Linear Regression",
                "code": "# Machine Learning - Linear Regression\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.linear_model import LinearRegression\n\n# Sample data: Years of Experience vs Salary\nX = np.array([[1], [2], [3], [4], [5], [6], [7], [8], [9], [10]])\ny = np.array([30000, 35000, 48000, 50000, 60000, 68000, 75000, 80000, 90000, 100000])\n\n# Create and train the model\nmodel = LinearRegression()\nmodel.fit(X, y)\n\n# Predict\ny_pred = model.predict(X)\n\n# Visualize\nplt.figure(figsize=(10, 6))\nplt.scatter(X, y, color='blue', label='Actual Data')\nplt.plot(X, y_pred, color='red', label='Regression Line')\nplt.title('Experience vs Salary (Linear Regression)')\nplt.xlabel('Years of Experience')\nplt.ylabel('Salary')\nplt.legend()\nplt.show()\n\nprint(f\"Prediction for 12 years: ${model.predict([[12]])[0]:,.2f}\")\n"
            },
            {
                "title": "ML Basics",
                "filename": "01_ML_Basics.py",
                "description": "Machine Learning is making the computer learn from studying data and statistics.",
                "code": "# Machine Learning Tutorial\n\"\"\"\nMachine Learning is making the computer learn from studying data and statistics.\n\"\"\"\n\nimport numpy\nfrom scipy import stats\n\n# Mean, Median, Mode\nspeed = [99,86,87,88,111,86,103,87,94,78,77,85,86]\nx = numpy.mean(speed)\ny = numpy.median(speed)\nz = stats.mode(speed)\nprint(f\"Mean: {x}, Median: {y}, Mode: {z}\")\n\n# Standard Deviation\nx = numpy.std(speed)\nprint(f\"Std Dev: {x}\")\n\n# Percentile\nx = numpy.percentile(speed, 75)\nprint(f\"75th Percentile: {x}\")\n\n# Data Distribution\nx = numpy.random.uniform(0.0, 5.0, 250)\n\n# Normal Data Distribution\nx = numpy.random.normal(5.0, 1.0, 100000)\n\n# Linear Regression\nfrom scipy import stats\nx = [5,7,8,7,2,17,2,9,4,11,12,9,6]\ny = [99,86,87,88,111,86,103,87,94,78,77,85,86]\nslope, intercept, r, p, std_err = stats.linregress(x, y)\n\ndef myfunc(x):\n  return slope * x + intercept\n\nspeed = myfunc(10)\nprint(f\"Predicted speed at age 10: {speed}\")\n\n# Train/Test\nnumpy.random.seed(2)\nx = numpy.random.normal(3, 1, 100)\ny = numpy.random.normal(150, 40, 100) / x\n\ntrain_x = x[:80]\ntrain_y = y[:80]\ntest_x = x[80:]\ntest_y = y[80:]\n"
            },
            {
                "title": "Logistic Regression",
                "filename": "02_Logistic_Regression.py",
                "description": "Example for Logistic Regression",
                "code": "# Machine Learning - Logistic Regression\nimport numpy as np\nfrom sklearn.linear_model import LogisticRegression\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import accuracy_score\n\n# Sample data: Studying Hours and Prep classes -> Pass(1) or Fail(0)\nX = np.array([[1, 0], [2, 0], [3, 0], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1], [10, 1]])\ny = np.array([0, 0, 0, 1, 1, 1, 1, 1, 1, 1])\n\n# Train/Test Split\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\n\n# Model\nmodel = LogisticRegression()\nmodel.fit(X_train, y_train)\n\n# Predict\npredictions = model.predict(X_test)\nprint(f\"Accuracy: {accuracy_score(y_test, predictions) * 100}%\")\n\n# Custom Prediction: 3 hours, no prep class\ntest_case = np.array([[3, 0]])\nresult = \"Pass\" if model.predict(test_case)[0] == 1 else \"Fail\"\nprint(f\"Result for 3hrs study, 0 prep: {result}\")\n"
            },
            {
                "title": "ML Advanced",
                "filename": "02_ML_Advanced.py",
                "description": "This file covers Decision Trees, Confusion Matrix, and Scaling.",
                "code": "# Machine Learning - Advanced Concepts\n\"\"\"\nThis file covers Decision Trees, Confusion Matrix, and Scaling.\n\"\"\"\n\n# Scaling\nimport pandas\nfrom sklearn import linear_model\nfrom sklearn.preprocessing import StandardScaler\nscale = StandardScaler()\n\n# Example Data\n# df = pandas.read_csv(\"data.csv\")\n# X = df[['Weight', 'Volume']]\n# scaledX = scale.fit_transform(X)\n\n# Decision Tree\nfrom sklearn import tree\nfrom sklearn.tree import DecisionTreeClassifier\nimport matplotlib.pyplot as plt\n\n# features = ['Age', 'Experience', 'Rank', 'Nationality']\n# X = df[features]\n# y = df['Go']\n# dtree = DecisionTreeClassifier()\n# dtree = dtree.fit(X, y)\n# tree.plot_tree(dtree, feature_names=features)\n\n# Confusion Matrix\nfrom sklearn import metrics\n# actual = numpy.random.binomial(1, 0.9, size = 1000)\n# predicted = numpy.random.binomial(1, 0.9, size = 1000)\n# confusion_matrix = metrics.confusion_matrix(actual, predicted)\n# cm_display = metrics.ConfusionMatrixDisplay(confusion_matrix = confusion_matrix, display_labels = [False, True])\n# cm_display.plot()\n\n# AUC - ROC Curve\n# auc = metrics.roc_auc_score(actual, y_pred_proba)\n"
            },
            {
                "title": "Decision Trees",
                "filename": "03_Decision_Trees.py",
                "description": "Example for Decision Trees",
                "code": "# Machine Learning - Decision Trees\nfrom sklearn.datasets import load_iris\nfrom sklearn.tree import DecisionTreeClassifier, plot_tree\nimport matplotlib.pyplot as plt\n\n# Load dataset\niris = load_iris()\nX = iris.data\ny = iris.target\n\n# Create Model\nclf = DecisionTreeClassifier(max_depth=3)\nclf.fit(X, y)\n\n# Visualize the Tree\nplt.figure(figsize=(15, 10))\nplot_tree(clf, filled=True, feature_names=iris.feature_names, class_names=iris.target_names)\nplt.title(\"Iris Dataset Decision Tree\")\nplt.show()\n\nprint(\"Decision Tree Model Trained and Visualized.\")\n"
            },
            {
                "title": "Random Forest",
                "filename": "04_Random_Forest.py",
                "description": "Example for Random Forest",
                "code": "# Machine Learning - Random Forest Classifier\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.datasets import make_classification\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import classification_report\n\n# Generate synthetic dataset\nX, y = make_classification(n_samples=1000, n_features=10, n_informative=5, n_classes=2, random_state=42)\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)\n\n# Random Forest Model (Ensemble Model)\nrf = RandomForestClassifier(n_estimators=100)\nrf.fit(X_train, y_train)\n\ny_pred = rf.predict(X_test)\nprint(\"--- Classification Report ---\")\nprint(classification_report(y_test, y_pred))\n"
            },
            {
                "title": "KNN",
                "filename": "05_KNN.py",
                "description": "Example for KNN",
                "code": "# Machine Learning - K-Nearest Neighbors (KNN)\nfrom sklearn.neighbors import KNeighborsClassifier\nfrom sklearn.datasets import load_iris\nfrom sklearn.model_selection import train_test_split\n\niris = load_iris()\nX_train, X_test, y_train, y_test = train_test_split(iris.data, iris.target, test_size=0.2)\n\n# KNN Model (k=3)\nknn = KNeighborsClassifier(n_neighbors=3)\nknn.fit(X_train, y_train)\n\naccuracy = knn.score(X_test, y_test)\nprint(f\"KNN (k=3) Accuracy: {accuracy * 100:.2f}%\")\n\n# Predict a single flower\nsample = [[5.1, 3.5, 1.4, 0.2]]\nprediction = knn.predict(sample)\nprint(f\"Sample Prediction: {iris.target_names[prediction][0]}\")\n"
            },
            {
                "title": "SVM",
                "filename": "06_SVM.py",
                "description": "Example for SVM",
                "code": "# Machine Learning - Support Vector Machines (SVM)\nfrom sklearn import svm\nfrom sklearn.datasets import load_digits\nfrom sklearn.model_selection import train_test_split\nimport matplotlib.pyplot as plt\n\n# Handwriting Digit Recognition\ndigits = load_digits()\n\nX_train, X_test, y_train, y_test = train_test_split(digits.data, digits.target, test_size=0.5, shuffle=False)\n\n# SVM Model with Radial Basis Function kernel\nclf = svm.SVC(gamma=0.001, C=100.)\nclf.fit(X_train, y_train)\n\n# Predict\npredicted = clf.predict(X_test)\n\n# Display some results\n_, axes = plt.subplots(nrows=1, ncols=4, figsize=(10, 3))\nfor ax, image, prediction in zip(axes, X_test, predicted):\n    ax.set_axis_off()\n    image = image.reshape(8, 8)\n    ax.imshow(image, cmap=plt.cm.gray_r, interpolation='nearest')\n    ax.set_title(f\"Pred: {prediction}\")\nplt.show()\n"
            },
            {
                "title": "KMeans Clustering",
                "filename": "07_KMeans_Clustering.py",
                "description": "Example for KMeans Clustering",
                "code": "# Machine Learning - K-Means Clustering\nimport matplotlib.pyplot as plt\nfrom sklearn.cluster import KMeans\nfrom sklearn.datasets import make_blobs\n\n# Create Unlabelled Data\nX, _ = make_blobs(n_samples=300, centers=4, cluster_std=0.60, random_state=0)\n\n# K-Means Model\nkmeans = KMeans(n_clusters=4)\nkmeans.fit(X)\ny_kmeans = kmeans.predict(X)\n\n# Scatter plot of clusters\nplt.figure(figsize=(10, 7))\nplt.scatter(X[:, 0], X[:, 1], c=y_kmeans, s=50, cmap='viridis')\n\n# Plot centroids\ncenters = kmeans.cluster_centers_\nplt.scatter(centers[:, 0], centers[:, 1], c='red', s=200, alpha=0.75, marker='X')\nplt.title(\"K-Means Clustering with Centroids\")\nplt.show()\n"
            },
            {
                "title": "PCA",
                "filename": "08_PCA.py",
                "description": "Example for PCA",
                "code": "# Machine Learning - Principal Component Analysis (PCA)\nfrom sklearn.decomposition import PCA\nfrom sklearn.datasets import load_iris\nimport matplotlib.pyplot as plt\n\niris = load_iris()\nX = iris.data\ny = iris.target\n\n# Reduce from 4 features to 2 principal components\npca = PCA(n_components=2)\nX_reduced = pca.fit_transform(X)\n\nprint(f\"Original shape: {X.shape}\")\nprint(f\"Reduced shape: {X_reduced.shape}\")\n\n# Visualize PCA result\nplt.figure(figsize=(8, 6))\nplt.scatter(X_reduced[:, 0], X_reduced[:, 1], c=y, cmap='plasma')\nplt.xlabel('First Principal Component')\nplt.ylabel('Second Principal Component')\nplt.title('PCA of Iris Dataset')\nplt.colorbar()\nplt.show()\n"
            },
            {
                "title": "Neural Networks",
                "filename": "09_Neural_Networks.py",
                "description": "Example for Neural Networks",
                "code": "# Machine Learning - Neural Networks (MLP Classifier)\nfrom sklearn.neural_network import MLPClassifier\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler\n\n# Load dataset\ncancer = load_breast_cancer()\nX_train, X_test, y_train, y_test = train_test_split(cancer.data, cancer.target)\n\n# Neural networks need data scaling\nscaler = StandardScaler()\nX_train = scaler.fit_transform(X_train)\nX_test = scaler.transform(X_test)\n\n# Multi-layer Perceptron (2 Hidden layers with 10 neurons each)\nmlp = MLPClassifier(hidden_layer_sizes=(10, 10), max_iter=1000)\nmlp.fit(X_train, y_train)\n\nprint(f\"Neural Network Train Accuracy: {mlp.score(X_train, y_train)*100:.2f}%\")\nprint(f\"Neural Network Test Accuracy: {mlp.score(X_test, y_test)*100:.2f}%\")\n"
            },
            {
                "title": "Model Evaluation",
                "filename": "10_Model_Evaluation.py",
                "description": "Example for Model Evaluation",
                "code": "# Machine Learning - Model Evaluation Metrics\nfrom sklearn.metrics import confusion_matrix, accuracy_score, precision_score, recall_score\nimport seaborn as sns\nimport matplotlib.pyplot as plt\n\n# Actual vs Predicted\ny_actual = [0, 1, 0, 1, 0, 1, 1, 0, 1, 0]\ny_pred =   [0, 1, 1, 1, 0, 0, 1, 0, 1, 1]\n\n# Calc Metrics\nacc = accuracy_score(y_actual, y_pred)\nprec = precision_score(y_actual, y_pred)\nrec = recall_score(y_actual, y_pred)\n\nprint(f\"Accuracy: {acc}\")\nprint(f\"Precision: {prec}\")\nprint(f\"Recall: {rec}\")\n\n# Confusion Matrix Heatmap\ncm = confusion_matrix(y_actual, y_pred)\nplt.figure(figsize=(6, 4))\nsns.heatmap(cm, annot=True, fmt='d', cmap='Blues')\nplt.xlabel('Predicted')\nplt.ylabel('Actual')\nplt.title('Confusion Matrix Visualization')\nplt.show()\n"
            },
            {
                "title": "Naive Bayes",
                "filename": "11_Naive_Bayes.py",
                "description": "Example for Naive Bayes",
                "code": "# Machine Learning - Naive Bayes Classifier\nfrom sklearn.datasets import load_wine\nfrom sklearn.naive_bayes import GaussianNB\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import classification_report\n\n# Load Wine dataset (classification problem)\nwine = load_wine()\nX_train, X_test, y_train, y_test = train_test_split(wine.data, wine.target, test_size=0.3)\n\n# Model\ngnb = GaussianNB()\ngnb.fit(X_train, y_train)\n\ny_pred = gnb.predict(X_test)\nprint(\"--- Naive Bayes Classification Report ---\")\nprint(classification_report(y_test, y_pred, target_names=wine.target_names))\n"
            },
            {
                "title": "Polynomial Regression",
                "filename": "12_Polynomial_Regression.py",
                "description": "Example for Polynomial Regression",
                "code": "# Machine Learning - Polynomial Regression\nimport numpy as np\nimport matplotlib.pyplot as plt\nfrom sklearn.preprocessing import PolynomialFeatures\nfrom sklearn.linear_model import LinearRegression\n\n# Synthetic non-linear data\nX = np.sort(5 * np.random.rand(80, 1), axis=0)\ny = np.sin(X).ravel() + np.random.normal(0, 0.1, X.shape[0])\n\n# Transform X into polynomial features (degree 3)\npoly = PolynomialFeatures(degree=3)\nX_poly = poly.fit_transform(X)\n\n# Fit Linear Regression on transformed features\nmodel = LinearRegression()\nmodel.fit(X_poly, y)\n\n# Predict\ny_pred = model.predict(X_poly)\n\n# Visualize\nplt.figure(figsize=(10, 6))\nplt.scatter(X, y, s=20, edgecolor=\"black\", c=\"darkorange\", label=\"data\")\nplt.plot(X, y_pred, color=\"cornflowerblue\", label=\"polynomial fit\", linewidth=2)\nplt.title(\"Polynomial Regression (Degree 3)\")\nplt.legend()\nplt.show()\n"
            },
            {
                "title": "Ridge Lasso Regression",
                "filename": "13_Ridge_Lasso_Regression.py",
                "description": "Example for Ridge Lasso Regression",
                "code": "# Machine Learning - Regularization (Ridge and Lasso)\nimport numpy as np\nfrom sklearn.linear_model import Ridge, Lasso, LinearRegression\nfrom sklearn.datasets import make_regression\nfrom sklearn.model_selection import train_test_split\n\nX, y = make_regression(n_samples=100, n_features=10, noise=0.1, random_state=42)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)\n\n# Ridge (L2) - Shrinks coefficients towards zero\nridge = Ridge(alpha=1.0)\nridge.fit(X_train, y_train)\n\n# Lasso (L1) - Encourages sparsity (some weights become exactly zero)\nlasso = Lasso(alpha=0.1)\nlasso.fit(X_train, y_train)\n\nprint(f\"Linear R2 Score: {LinearRegression().fit(X_train, y_train).score(X_test, y_test):.4f}\")\nprint(f\"Ridge R2 Score: {ridge.score(X_test, y_test):.4f}\")\nprint(f\"Lasso R2 Score: {lasso.score(X_test, y_test):.4f}\")\n"
            },
            {
                "title": "Cross Validation",
                "filename": "14_Cross_Validation.py",
                "description": "Example for Cross Validation",
                "code": "# Machine Learning - Cross-Validation\nfrom sklearn.model_selection import cross_val_score\nfrom sklearn.ensemble import RandomForestClassifier\nfrom sklearn.datasets import load_iris\n\niris = load_iris()\nrf = RandomForestClassifier(n_estimators=100)\n\n# 5-Fold Cross Validation\nscores = cross_val_score(rf, iris.data, iris.target, cv=5)\n\nprint(f\"Scores for each fold: {scores}\")\nprint(f\"Mean Accuracy: {scores.mean() * 100:.2f}%\")\nprint(f\"Standard Deviation: {scores.std():.4f}\")\n"
            },
            {
                "title": "Hyperparameter Tuning",
                "filename": "15_Hyperparameter_Tuning.py",
                "description": "Example for Hyperparameter Tuning",
                "code": "# Machine Learning - Hyperparameter Tuning (Grid Search)\nfrom sklearn.model_selection import GridSearchCV\nfrom sklearn.svm import SVC\nfrom sklearn.datasets import load_iris\n\niris = load_iris()\n\n# Define parameter grid\nparam_grid = {\n    'C': [0.1, 1, 10, 100],\n    'gamma': [1, 0.1, 0.01, 0.001],\n    'kernel': ['rbf', 'poly', 'sigmoid']\n}\n\ngrid = GridSearchCV(SVC(), param_grid, refit=True, verbose=2, cv=5)\ngrid.fit(iris.data, iris.target)\n\nprint(f\"Best Parameters: {grid.best_params_}\")\nprint(f\"Best Score: {grid.best_score_}\")\n"
            },
            {
                "title": "Gradient Boosting",
                "filename": "16_Gradient_Boosting.py",
                "description": "Example for Gradient Boosting",
                "code": "# Machine Learning - Gradient Boosting\nfrom sklearn.ensemble import GradientBoostingClassifier\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\n\ncancer = load_breast_cancer()\nX_train, X_test, y_train, y_test = train_test_split(cancer.data, cancer.target)\n\n# Gradient Boosting Model\ngb = GradientBoostingClassifier(n_estimators=100, learning_rate=0.1, max_depth=3)\ngb.fit(X_train, y_train)\n\nprint(f\"Gradient Boosting Train Score: {gb.score(X_train, y_train)*100:.2f}%\")\nprint(f\"Gradient Boosting Test Score: {gb.score(X_test, y_test)*100:.2f}%\")\n"
            },
            {
                "title": "DBSCAN Clustering",
                "filename": "17_DBSCAN_Clustering.py",
                "description": "Example for DBSCAN Clustering",
                "code": "# Machine Learning - DBSCAN Clustering\nimport matplotlib.pyplot as plt\nfrom sklearn.cluster import DBSCAN\nfrom sklearn.datasets import make_moons\n\n# Create non-spherical data (Moons)\nX, _ = make_moons(n_samples=200, noise=0.05, random_state=0)\n\n# DBSCAN (Density-Based Spatial Clustering of Applications with Noise)\ndbscan = DBSCAN(eps=0.3, min_samples=5)\ny_dbscan = dbscan.fit_predict(X)\n\nplt.figure(figsize=(10, 7))\nplt.scatter(X[:, 0], X[:, 1], c=y_dbscan, cmap='plasma')\nplt.title(\"DBSCAN Clustering (Handles Noise and Arbitrary Shapes)\")\nplt.show()\n\n# -1 in y_dbscan represents noise/outliers\nprint(f\"Detected Noisy points: {list(y_dbscan).count(-1)}\")\n"
            },
            {
                "title": "Hierarchical Clustering",
                "filename": "18_Hierarchical_Clustering.py",
                "description": "Example for Hierarchical Clustering",
                "code": "# Machine Learning - Hierarchical Clustering\nimport matplotlib.pyplot as plt\nfrom scipy.cluster.hierarchy import dendrogram, linkage\nfrom sklearn.datasets import make_blobs\n\nX, _ = make_blobs(n_samples=50, centers=3, random_state=0)\n\n# Ward linkage minimizes the variance of the clusters being merged\nlinked = linkage(X, 'ward')\n\nplt.figure(figsize=(10, 7))\ndendrogram(linked, orientation='top', distance_sort='descending', show_leaf_counts=True)\nplt.title(\"Hierarchical Clustering Dendrogram\")\nplt.xlabel(\"Sample Index\")\nplt.ylabel(\"Distance\")\nplt.show()\n"
            },
            {
                "title": "NLP Basics",
                "filename": "19_NLP_Basics.py",
                "description": "Example for NLP Basics",
                "code": "# Machine Learning - NLP Basics (Text Vectorization)\nfrom sklearn.feature_extraction.text import CountVectorizer, TfidfVectorizer\n\ndocuments = [\n    \"Python is easy to learn and fun.\",\n    \"Machine Learning is powerful and complex.\",\n    \"Python Python machine machine.\",\n    \"The weather is great today.\"\n]\n\n# 1. Count Vectorizer (Bag of Words)\ncv = CountVectorizer()\nX_cv = cv.fit_transform(documents)\nprint(\"--- Count Vectorizer Feature Names ---\")\nprint(cv.get_feature_names_out())\n\n# 2. TF-IDF Vectorizer (Importance scoring)\ntfidf = TfidfVectorizer()\nX_tfidf = tfidf.fit_transform(documents)\nprint(\"\\n--- TF-IDF Matrix (Snippet) ---\")\nprint(X_tfidf.toarray()[:1]) # Showing first document vector\n"
            },
            {
                "title": "Pipeline",
                "filename": "20_Pipeline.py",
                "description": "Example for Pipeline",
                "code": "# Machine Learning - Scikit-Learn Pipeline\nfrom sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.svm import SVC\nfrom sklearn.datasets import load_breast_cancer\nfrom sklearn.model_selection import train_test_split\n\ncancer = load_breast_cancer()\nX_train, X_test, y_train, y_test = train_test_split(cancer.data, cancer.target)\n\n# Define Pipeline: Scale then Classify\npipe = Pipeline([\n    ('scaler', StandardScaler()),\n    ('svc', SVC())\n])\n\n# Fit as a single object\npipe.fit(X_train, y_train)\n\nprint(f\"Pipeline Test Accuracy: {pipe.score(X_test, y_test)*100:.2f}%\")\n"
            }
        ]
    },
    {
        "name": "Python Reference",
        "slug": "09_Reference",
        "items": [
            {
                "title": "Built in Functions",
                "filename": "01_Built_in_Functions.py",
                "description": "Python has a set of built-in functions.",
                "code": "# Python Reference - Built-in Functions\n\"\"\"\nPython has a set of built-in functions.\n\"\"\"\n\n# abs() Returns the absolute value of a number\nprint(abs(-7.25))\n\n# all() Returns True if all items in an iterable object are true\nmylist = [True, True, True]\nprint(all(mylist))\n\n# any() Returns True if any item in an iterable object is true\nprint(any(mylist))\n\n# bin() Returns the binary version of a number\nprint(bin(36))\n\n# bool() Returns the boolean value of the specified object\nprint(bool(1))\n\n# dict() Returns a dictionary (Array)\n# dir() Returns a list of the specified object's properties and methods\n# enumerate() Takes a collection and returns it as an enumerate object\nx = ('apple', 'banana', 'cherry')\ny = enumerate(x)\n\n# filter() Use a filter function to exclude items in an iterable object\n# help() Executes the built-in help system\n# id() Returns the id of an object\n# input() Allowing user input\n# int() Returns an integer number\n# len() Returns the length of an object\n# list() Returns a list\n# map() Returns the specified iterator with the specified function applied to each item\n# max() Returns the largest item in an iterable\n# min() Returns the smallest item in an iterable\n# pow() Returns the value of x to the power of y\n# print() Prints to the standard output device\n# range() Returns a sequence of numbers, starting from 0 and increments by 1\n# reversed() Returns a reversed iterator\n# round() Rounds a numbers\n# set() Returns a new set object\n# sorted() Returns a sorted list\n# str() Returns a string object\n# sum() Sums the items of an iterator\n# tuple() Returns a tuple\n# type() Returns the type of an object\n# zip() Returns an iterator, from two or more iterators\n"
            },
            {
                "title": "Builtin Functions",
                "filename": "01_Builtin_Functions.py",
                "description": "Python includes a set of built-in functions that are always available.",
                "code": "# Reference - Built-in Functions\n\"\"\"\nPython includes a set of built-in functions that are always available.\n\"\"\"\n\n# Numeric Functions\nprint(f\"Absolute (-10): {abs(-10)}\")\nprint(f\"Max (1, 5, 2): {max(1, 5, 2)}\")\nprint(f\"Sum ([1, 2, 3]): {sum([1, 2, 3])}\")\nprint(f\"Power (2^3): {pow(2, 3)}\")\n\n# Iteration Utilities\nnames = [\"Alice\", \"Bob\", \"Charlie\"]\nfor idx, name in enumerate(names):\n    print(f\"{idx}: {name}\")\n\nages = [25, 30, 35]\nfor name, age in zip(names, ages):\n    print(f\"{name} is {age}\")\n\n# Transformation\nnumbers = [1, 2, 3, 4]\nsquared = list(map(lambda x: x**2, numbers))\nevens = list(filter(lambda x: x % 2 == 0, numbers))\n\nprint(f\"Squared: {squared}\")\nprint(f\"Evens: {evens}\")\n\n# Meta\nprint(f\"Type of squared: {type(squared)}\")\nprint(f\"Has attribute? {hasattr(list, 'append')}\")\n"
            },
            {
                "title": "Built in Modules",
                "filename": "02_Built_in_Modules.py",
                "description": "Examples of commonly used built-in modules.",
                "code": "# Python Built-in Modules Reference\n\"\"\"\nExamples of commonly used built-in modules.\n\"\"\"\n\n# 1. Random Module\nimport random\nprint(f\"Random float: {random.random()}\")\nprint(f\"Random int 1-10: {random.randint(1, 10)}\")\nmylist = [\"apple\", \"banana\", \"cherry\"]\nprint(f\"Random choice: {random.choice(mylist)}\")\n\n# 2. Math Module\nimport math\nprint(f\"Square root of 64: {math.sqrt(64)}\")\nprint(f\"Pi: {math.pi}\")\n\n# 3. Statistics Module\nimport statistics\ndata = [1, 2, 3, 4, 5, 5, 6]\nprint(f\"Mean: {statistics.mean(data)}\")\nprint(f\"Median: {statistics.median(data)}\")\nprint(f\"Mode: {statistics.mode(data)}\")\n\n# 4. JSON (Already covered in 28_JSON.py)\n\n# 5. Datetime Module\nimport datetime\nx = datetime.datetime.now()\nprint(f\"Current Date/Time: {x}\")\nprint(f\"Year: {x.year}\")\nprint(f\"Weekday: {x.strftime('%A')}\")\n\n# 6. Requests Module (Needs installation: pip install requests)\n# import requests\n# x = requests.get('https://w3schools.com/python/demopage.htm')\n# print(x.status_code)\n"
            },
            {
                "title": "Python Keywords",
                "filename": "02_Python_Keywords.py",
                "description": "A guide to Python's reserved keywords and their basic usage.",
                "code": "# Reference - Python Keywords\n\"\"\"\nA guide to Python's reserved keywords and their basic usage.\n\"\"\"\n\n# Flow Control\nif True: pass\nelif False: pass\nelse: pass\n\nfor i in range(1): continue\nwhile False: break\n\n# Logic\nprint(f\"True and False: {True and False}\")\nprint(f\"True or False: {True or False}\")\nprint(f\"not True: {not True}\")\n\n# Scope & Definitions\ndef function():\n    global x # Access global variable\n    x = 10\n    nonlocal y # Access variable in outer function\n    \nclass MyClass: pass\n\n# Identity and Membership\na = [1, 2]\nb = a\nprint(f\"a is b: {a is b}\") # Identity\nprint(f\"1 in a: {1 in a}\") # Membership\n\n# Error Handling\ntry: raise ValueError(\"Error\")\nexcept ValueError as e: print(e)\nfinally: pass # Always runs\n\n# Async (Modern keywords)\n# async def my_async_fn():\n#     await some_task()\n"
            }
        ]
    },
    {
        "name": "Common Examples",
        "slug": "10_How_To",
        "items": [
            {
                "title": "Check Empty List",
                "filename": "01_Check_Empty_List.py",
                "description": "Example for Check Empty List",
                "code": "# How To - Check if a List is Empty\nmy_list = []\n\n# Pythonic way: empty sequences are False\nif not my_list:\n    print(\"The list is empty\")\nelse:\n    print(\"The list is not empty\")\n\n# Less pythonic but explicit\nif len(my_list) == 0:\n    print(\"Length is 0\")\n"
            },
            {
                "title": "Examples",
                "filename": "01_Examples.py",
                "description": "Example for Examples",
                "code": "# Python How To... Examples\n\n# 1. Remove List Duplicates\nmylist = [\"a\", \"b\", \"a\", \"c\", \"c\"]\nmylist = list(dict.fromkeys(mylist))\nprint(f\"Remove Duplicates: {mylist}\")\n\n# 2. Reverse a String\ntxt = \"Hello World\"[::-1]\nprint(f\"Reverse String: {txt}\")\n\n# 3. Add Two Numbers\nx = 5\ny = 10\nprint(f\"Sum: {x + y}\")\n\n# 4. Check if String is Palindrome\ns = \"radar\"\nis_palindrome = s == s[::-1]\nprint(f\"Is Palindrome: {is_palindrome}\")\n\n# 5. Swap Two Variables\na = 5\nb = 10\na, b = b, a\nprint(f\"Swap: a={a}, b={b}\")\n\n# 6. Flatten a List of Lists\nnested_list = [[1, 2], [3, 4], [5, 6]]\nflat_list = [item for sublist in nested_list for item in sublist]\nprint(f\"Flattened List: {flat_list}\")\n\n# 7. Sort a List of Dictionaries by Key\nlist_of_dicts = [{\"name\": \"John\", \"age\": 30}, {\"name\": \"Jane\", \"age\": 25}]\nsorted_list = sorted(list_of_dicts, key=lambda x: x['age'])\nprint(f\"Sorted Dictionaries: {sorted_list}\")\n\n# 8. Merge Two Dictionaries\ndict1 = {'a': 1, 'b': 2}\ndict2 = {'c': 3, 'd': 4}\nmerged_dict = {**dict1, **dict2}\nprint(f\"Merged Dictionary: {merged_dict}\")\n\n# 9. Get the Frequency of Elements in a List\nfrom collections import Counter\ncounts = Counter(['a', 'b', 'a', 'c', 'b', 'a'])\nprint(f\"Frequencies: {dict(counts)}\")\n"
            },
            {
                "title": "Merge Dictionaries",
                "filename": "02_Merge_Dictionaries.py",
                "description": "Example for Merge Dictionaries",
                "code": "# How To - Merge Two Dictionaries\ndict1 = {'a': 1, 'b': 2}\ndict2 = {'b': 3, 'c': 4}\n\n# Method 1: Python 3.9+ (| operator)\nmerged = dict1 | dict2\nprint(f\"Merged (|): {merged}\")\n\n# Method 2: Unpacking (Older versions)\nmerged2 = {**dict1, **dict2}\nprint(f\"Merged (**): {merged2}\")\n\n# Method 3: update() method\ndict1.update(dict2)\nprint(f\"Updated: {dict1}\")\n"
            },
            {
                "title": "Reverse Sequences",
                "filename": "03_Reverse_Sequences.py",
                "description": "Example for Reverse Sequences",
                "code": "# How To - Reversal (List and String)\ntext = \"Antigravity\"\nmy_list = [1, 2, 3, 4, 5]\n\n# Using Slicing [start:stop:step]\nrev_string = text[::-1]\nrev_list = my_list[::-1]\n\nprint(f\"Original String: {text} -> Reversed: {rev_string}\")\nprint(f\"Original List: {my_list} -> Reversed: {rev_list}\")\n\n# Using reverse() method (in-place)\nmy_list.reverse()\nprint(f\"In-place Reversed List: {my_list}\")\n"
            },
            {
                "title": "Sort Dict List",
                "filename": "04_Sort_Dict_List.py",
                "description": "Example for Sort Dict List",
                "code": "# How To - Sort a List of Dictionaries\nusers = [\n    {\"name\": \"Alice\", \"age\": 25},\n    {\"name\": \"Bob\", \"age\": 20},\n    {\"name\": \"Charlie\", \"age\": 30}\n]\n\n# Sort by age\nusers.sort(key=lambda x: x['age'])\nprint(f\"Sorted by Age: {users}\")\n\n# Sort by name (descending)\nsorted_names = sorted(users, key=lambda x: x['name'], reverse=True)\nprint(f\"Sorted by Name Desc: {sorted_names}\")\n"
            },
            {
                "title": "Unique Elements",
                "filename": "05_Unique_Elements.py",
                "description": "Example for Unique Elements",
                "code": "# How To - Get Unique Items from List\nmy_list = [1, 2, 2, 3, 4, 4, 4, 5]\n\n# Using set() (Order not guaranteed)\nunique_items = list(set(my_list))\nprint(f\"Unique (set): {unique_items}\")\n\n# Preserving order (Python 3.7+)\nunique_ordered = list(dict.fromkeys(my_list))\nprint(f\"Unique (ordered): {unique_ordered}\")\n"
            },
            {
                "title": "Flatten List",
                "filename": "06_Flatten_List.py",
                "description": "Example for Flatten List",
                "code": "# How To - Flatten a Nested List\nnested_list = [[1, 2], [3, 4], [5, 6]]\n\n# Using List Comprehension\nflat = [item for sublist in nested_list for item in sublist]\nprint(f\"Flattened (comprehension): {flat}\")\n\n# Using itertools\nimport itertools\nflat2 = list(itertools.chain(*nested_list))\nprint(f\"Flattened (itertools): {flat2}\")\n"
            },
            {
                "title": "Measure Time",
                "filename": "07_Measure_Time.py",
                "description": "Example for Measure Time",
                "code": "# How To - Measure Execution Time\nimport time\n\nstart_time = time.time()\n\n# Code to measure\nsum = 0\nfor i in range(1000000):\n    sum += i\n\nend_time = time.time()\nprint(f\"Result: {sum}\")\nprint(f\"Execution Time: {end_time - start_time:.6f} seconds\")\n\n# Using timeit for small snippets\nimport timeit\nprint(f\"Timeit: {timeit.timeit('\\\"-\\\".join(str(n) for n in range(100))', number=10000)}\")\n"
            },
            {
                "title": "List Files",
                "filename": "08_List_Files.py",
                "description": "Example for List Files",
                "code": "# How To - List Files in a Directory\nimport os\n\n# 1. Using os.listdir\nconsole_files = os.listdir('.')\nprint(f\"All files: {console_files[:5]}...\")\n\n# 2. Filtering for specific extension\npython_files = [f for f in os.listdir('.') if f.endswith('.py')]\nprint(f\"Python files: {python_files[:5]}...\")\n\n# 3. Using os.walk (Recursive)\nprint(\"\\n--- Recursive Walk ---\")\nfor root, dirs, files in os.walk('.'):\n    # Just show first root for example\n    print(f\"Found {len(files)} files in {root}\")\n    break \n"
            },
            {
                "title": "Environment Vars",
                "filename": "09_Environment_Vars.py",
                "description": "Example for Environment Vars",
                "code": "# How To - Read and Write Environment Variables\nimport os\n\n# Set variable\nos.environ['API_KEY'] = '12345_SECRET_KEY'\n\n# Get variable\napi_key = os.environ.get('API_KEY')\nprint(f\"API KEY: {api_key}\")\n\n# Get with default value (if not exists)\ndb_url = os.environ.get('DATABASE_URL', 'localhost:5432')\nprint(f\"DB URL (default): {db_url}\")\n\n# Check if exists\nif 'USER' in os.environ:\n    print(f\"User: {os.environ['USER']}\")\n"
            },
            {
                "title": "Random ID",
                "filename": "10_Random_ID.py",
                "description": "Example for Random ID",
                "code": "# How To - Random String Generation\nimport random\nimport string\n\ndef generate_id(length=8):\n    # string.ascii_letters contains a-z and A-Z\n    # string.digits contains 0-9\n    characters = string.ascii_letters + string.digits\n    return ''.join(random.choice(characters) for _ in range(length))\n\nprint(f\"Random ID: {generate_id()}\")\nprint(f\"Strong Password: {generate_id(16)}\")\n"
            },
            {
                "title": "Number Formatting",
                "filename": "11_Number_Formatting.py",
                "description": "Example for Number Formatting",
                "code": "# How To - Format Currency and Large Numbers\nprice = 12500.75\n\n# 1. Using f-strings (Comma separator and 2 decimals)\nprint(f\"Price: ${price:,.2f}\")\n\n# 2. Percentage formatting\nprogress = 0.756\nprint(f\"Progress: {progress:.1%}\")\n\n# 3. Large scientific numbers\nbig_num = 1000000000\nprint(f\"Exponential: {big_num:.2e}\")\n"
            },
            {
                "title": "Check Dict Key",
                "filename": "12_Check_Dict_Key.py",
                "description": "Example for Check Dict Key",
                "code": "# How To - Check if Key Exists in Dictionary\nuser = {\"name\": \"Alice\", \"role\": \"admin\"}\n\n# Method 1: 'in' keyword (Standard)\nif \"role\" in user:\n    print(f\"Role exists: {user['role']}\")\n\n# Method 2: .get() (Safe access)\nage = user.get(\"age\", \"Unknown\")\nprint(f\"Age: {age}\")\n\n# Method 3: Handling missing keys\nif \"age\" not in user:\n    user[\"age\"] = 25\n"
            },
            {
                "title": "Deep vs Shallow",
                "filename": "13_Deep_vs_Shallow.py",
                "description": "Example for Deep vs Shallow",
                "code": "# How To - Deep Copy vs Shallow Copy\nimport copy\n\noriginal = [[1, 2, 3], [4, 5, 6]]\n\n# 1. Shallow Copy (Changes nested items)\nshallow = list(original)\nshallow[0][0] = 'X'\nprint(f\"Original changed by shallow: {original}\")\n\n# 2. Deep Copy (Complete independent copy)\ndeep = copy.deepcopy(original)\ndeep[0][0] = 'WIN'\nprint(f\"Original NOT changed by deep: {original}\")\nprint(f\"Deep Copy: {deep}\")\n"
            },
            {
                "title": "Comprehension Logic",
                "filename": "14_Comprehension_Logic.py",
                "description": "Example for Comprehension Logic",
                "code": "# How To - List Comprehension with Conditions\nnumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\n\n# 1. Simple comprehension\nsquares = [n**2 for n in numbers]\n\n# 2. With IF filter (Only even squares)\neven_squares = [n**2 for n in numbers if n % 2 == 0]\n\n# 3. With IF-ELSE (Ternary in comprehension)\n# Mark as 'EVEN' or 'ODD'\nlabels = [\"EVEN\" if n % 2 == 0 else \"ODD\" for n in numbers]\n\nprint(f\"Even Squares: {even_squares}\")\nprint(f\"Labels: {labels[:5]}...\")\n"
            },
            {
                "title": "CLI Arguments",
                "filename": "15_CLI_Arguments.py",
                "description": "Example for CLI Arguments",
                "code": "# How To - Read Command Line Arguments\nimport sys\n\n# sys.argv is a list containing script name at [0] \n# and arguments starting from [1]\n\nprint(f\"Script Name: {sys.argv[0]}\")\n\nif len(sys.argv) > 1:\n    print(f\"First Argument: {sys.argv[1]}\")\n    print(f\"All Total Arguments: {len(sys.argv) - 1}\")\nelse:\n    print(\"No arguments provided.\")\n\n# For complex cases, use 'argparse' module\n"
            }
        ]
    },
    {
        "name": "UI Libraries",
        "slug": "11_UI_Libraries",
        "items": [
            {
                "title": "Tkinter Basics",
                "filename": "01_Tkinter_Basics.py",
                "description": "Example for Tkinter Basics",
                "code": "# UI Libraries - Tkinter Basics\nimport tkinter as tk\nfrom tkinter import messagebox\n\ndef on_click():\n    messagebox.showinfo(\"Hello\", f\"Hello, {name_entry.get()}!\")\n\n# Create main window\nroot = tk.Tk()\nroot.title(\"Python UI with Tkinter\")\nroot.geometry(\"400x250\")\n\n# Widgets\nlabel = tk.Label(root, text=\"Enter your name:\", font=(\"Arial\", 12))\nlabel.pack(pady=10)\n\nname_entry = tk.Entry(root)\nname_entry.pack(pady=5)\n\nbutton = tk.Button(root, text=\"Greet Me!\", command=on_click, bg=\"blue\", fg=\"white\")\nbutton.pack(pady=20)\n\n# Start application\n# root.mainloop() # Commented out for headless environment\nprint(\"Tkinter UI Script Initialized.\")\n"
            },
            {
                "title": "CustomTkinter",
                "filename": "02_CustomTkinter.py",
                "description": "Note: Requires 'customtkinter' library.",
                "code": "# UI Libraries - CustomTkinter (Modern UI)\n\"\"\"\nNote: Requires 'customtkinter' library.\npip install customtkinter\n\"\"\"\n# import customtkinter as ctk\n\n# ctk.set_appearance_mode(\"dark\")\n# ctk.set_default_color_theme(\"blue\")\n\n# class App(ctk.CTk):\n#     def __init__(self):\n#         super().__init__()\n#         self.title(\"Modern Python UI\")\n#         self.geometry(\"400x300\")\n        \n#         self.label = ctk.CTkLabel(self, text=\"Modern CustomTkinter UI\", font=(\"Roboto\", 20))\n#         self.label.pack(pady=20)\n        \n#         self.button = ctk.CTkButton(self, text=\"Click Me\", command=self.btn_callback)\n#         self.button.pack(pady=20)\n        \n#     def btn_callback(self):\n#         print(\"Button Clicked!\")\n\n# if __name__ == \"__main__\":\n#     app = App()\n#     # app.mainloop()\n\nprint(\"CustomTkinter Example: Modernizes standard Tkinter with dark mode support.\")\n"
            },
            {
                "title": "PyQt Basics",
                "filename": "03_PyQt_Basics.py",
                "description": "Note: Requires 'PyQt6' library.",
                "code": "# UI Libraries - PyQt6 Hello World\n\"\"\"\nNote: Requires 'PyQt6' library.\npip install PyQt6\n\"\"\"\n# from PyQt6.QtWidgets import QApplication, QLabel, QWidget, QVBoxLayout\n# import sys\n\n# def run_app():\n#     app = QApplication(sys.argv)\n#     window = QWidget()\n#     window.setWindowTitle('PyQt6 UI')\n    \n#     layout = QVBoxLayout()\n#     layout.addWidget(QLabel('<h1>Hello from PyQt6!</h1>'))\n#     layout.addWidget(QLabel('Professional cross-platform UI framework.'))\n    \n#     window.setLayout(layout)\n#     window.show()\n#     # sys.exit(app.exec())\n\nprint(\"PyQt6 Example: High-performance desktop UI library for Python.\")\n"
            },
            {
                "title": "Streamlit WebUI",
                "filename": "04_Streamlit_WebUI.py",
                "description": "Note: Requires 'streamlit' library.",
                "code": "# UI Libraries - Streamlit Data Dashboard\n\"\"\"\nNote: Requires 'streamlit' library.\npip install streamlit\nRun with: streamlit run filename.py\n\"\"\"\n# import streamlit as st\n# import pandas as pd\n# import numpy as np\n\n# st.title(\"My Data Science Dashboard\")\n# st.write(\"Building web UIs for data apps is incredibly fast with Streamlit.\")\n\n# chart_data = pd.DataFrame(\n#     np.random.randn(20, 3),\n#     columns=['a', 'b', 'c']\n# )\n\n# st.line_chart(chart_data)\n\n# if st.button('Say hello'):\n#     st.write('Why hello there')\n# else:\n#     st.write('Goodbye')\n\nprint(\"Streamlit Example: The easiest way to build and share data apps.\")\n"
            },
            {
                "title": "Gradio ML UI",
                "filename": "05_Gradio_ML_UI.py",
                "description": "Note: Requires 'gradio' library.",
                "code": "# UI Libraries - Gradio ML Interface\n\"\"\"\nNote: Requires 'gradio' library.\npip install gradio\n\"\"\"\n# import gradio as gr\n\n# def greet(name, is_morning):\n#     greeting = \"Good morning\" if is_morning else \"Good evening\"\n#     return f\"{greeting} {name}!\"\n\n# demo = gr.Interface(\n#     fn=greet,\n#     inputs=[\"text\", \"checkbox\"],\n#     outputs=\"text\",\n# )\n\n# # demo.launch()\n\nprint(\"Gradio Example: Quickly create UIs for your Machine Learning models.\")\n"
            },
            {
                "title": "Kivy MultiTouch",
                "filename": "06_Kivy_MultiTouch.py",
                "description": "Note: Requires 'kivy' library.",
                "code": "# UI Libraries - Kivy (Mobile & Desktop)\n\"\"\"\nNote: Requires 'kivy' library.\npip install kivy\n\"\"\"\n# from kivy.app import App\n# from kivy.uix.button import Button\n\n# class TestApp(App):\n#     def build(self):\n#         return Button(text='Hello World from Kivy')\n\n# if __name__ == '__main__':\n#     # TestApp().run()\n#     pass\n\nprint(\"Kivy Example: Open source library for developing multi-touch applications.\")\n"
            },
            {
                "title": "PySimpleGUI",
                "filename": "07_PySimpleGUI.py",
                "description": "Note: Requires 'PySimpleGUI' library.",
                "code": "# UI Libraries - PySimpleGUI\n\"\"\"\nNote: Requires 'PySimpleGUI' library.\npip install PySimpleGUI\n\"\"\"\n# import PySimpleGUI as sg\n\n# sg.theme('DarkAmber')   # Add a touch of color\n# # All the stuff inside your window\n# layout = [  [sg.Text('Some text on Row 1')],\n#             [sg.Text('Enter something on Row 2'), sg.InputText()],\n#             [sg.Button('Ok'), sg.Button('Cancel')] ]\n\n# # Create the Window\n# window = sg.Window('Window Title', layout)\n# # Event Loop to process \"events\" and get the \"values\" of the inputs\n# # while True:\n# #     event, values = window.read()\n# #     if event == sg.WIN_CLOSED or event == 'Cancel': # if user closes window or clicks cancel\n# #         break\n# #     print('You entered ', values[0])\n\n# window.close()\n\nprint(\"PySimpleGUI Example: Transforms complex GUI frameworks into simple code.\")\n"
            },
            {
                "title": "Flet UI",
                "filename": "08_Flet_UI.py",
                "description": "Note: Requires 'flet' library.",
                "code": "# UI Libraries - Flet (Flutter for Python)\n\"\"\"\nNote: Requires 'flet' library.\npip install flet\n\"\"\"\n# import flet as ft\n\n# def main(page: ft.Page):\n#     page.title = \"Flet counter example\"\n#     page.vertical_alignment = ft.MainAxisAlignment.CENTER\n\n#     txt_number = ft.TextField(value=\"0\", text_align=ft.TextAlign.RIGHT, width=100)\n\n#     def minus_click(e):\n#         txt_number.value = str(int(txt_number.value) - 1)\n#         page.update()\n\n#     def plus_click(e):\n#         txt_number.value = str(int(txt_number.value) + 1)\n#         page.update()\n\n#     page.add(\n#         ft.Row(\n#             [\n#                 ft.IconButton(ft.icons.REMOVE, on_click=minus_click),\n#                 txt_number,\n#                 ft.IconButton(ft.icons.ADD, on_click=plus_click),\n#             ],\n#             alignment=ft.MainAxisAlignment.CENTER,\n#         )\n#     )\n\n# # ft.app(target=main)\n\nprint(\"Flet Example: Build real-time web, mobile, and desktop apps in Python based on Flutter.\")\n"
            },
            {
                "title": "DearPyGui",
                "filename": "09_DearPyGui.py",
                "description": "Note: Requires 'dearpygui' library.",
                "code": "# UI Libraries - Dear PyGui (GPU Accelerated)\n\"\"\"\nNote: Requires 'dearpygui' library.\npip install dearpygui\n\"\"\"\n# import dearpygui.dearpygui as dpg\n\n# dpg.create_context()\n\n# with dpg.window(label=\"Example Window\"):\n#     dpg.add_text(\"Hello, world\")\n#     dpg.add_button(label=\"Save\")\n#     dpg.add_input_text(label=\"string\", default_value=\"Quick brown fox\")\n#     dpg.add_slider_float(label=\"float\", default_value=0.273, max_value=1)\n\n# dpg.create_viewport(title='Custom Title', width=600, height=200)\n# dpg.setup_dearpygui()\n# dpg.show_viewport()\n# # dpg.start_dearpygui()\n# dpg.destroy_context()\n\nprint(\"Dear PyGui Example: A GPU accelerated Python GUI framework.\")\n"
            },
            {
                "title": "NiceGUI",
                "filename": "10_NiceGUI.py",
                "description": "Note: Requires 'nicegui' library.",
                "code": "# UI Libraries - NiceGUI (Web-based UI)\n\"\"\"\nNote: Requires 'nicegui' library.\npip install nicegui\n\"\"\"\n# from nicegui import ui\n\n# ui.label('Hello NiceGUI!')\n# ui.button('BUTTON', on_click=lambda: ui.notify('button was pressed'))\n\n# # ui.run()\n\nprint(\"NiceGUI Example: Browser-based UI with Python-only code.\")\n"
            }
        ]
    },
    {
        "name": "Language Integration",
        "slug": "12_Integration",
        "items": [
            {
                "title": "C ctypes",
                "filename": "01_C_ctypes.py",
                "description": "ctypes is a foreign function library for Python. It provides C compatible ",
                "code": "# Integration - Python and C (ctypes)\n\"\"\"\nctypes is a foreign function library for Python. It provides C compatible \ndata types, and allows calling functions in DLLs or shared libraries.\n\"\"\"\nimport ctypes\nfrom ctypes import util\n\n# Example 1: Using the standard C library (libc)\n# On Windows, this is usually msvcrt\nlibc_name = util.find_library('c') or 'msvcrt'\nlibc = ctypes.CDLL(libc_name)\n\n# Call C 'printf' function\n# Note: we need to encode string to bytes\nlibc.printf(b\"Hello from the C Standard Library!\\n\")\n\n# Example 2: Accessing system time via C\n# time_t time(time_t *tloc);\nt = libc.time(None)\nprint(f\"Unix Timestamp from C: {t}\")\n\n# In a real scenario, you would compile your own C code into a .so or .dll:\n# // example.c -> gcc -shared -o example.so example.c\n# // int add(int a, int b) { return a + b; }\n# # lib = ctypes.CDLL('./example.so')\n# # result = lib.add(10, 20)\n"
            },
            {
                "title": "Cplusplus pybind11",
                "filename": "02_Cplusplus_pybind11.py",
                "description": "pybind11 is a lightweight header-only library that exposes C++ types ",
                "code": "# Integration - Python and C++ (pybind11)\n\"\"\"\npybind11 is a lightweight header-only library that exposes C++ types \nin Python and vice versa, mainly to create Python bindings of existing C++ code.\n\nTypical C++ side code (example.cpp):\n#include <pybind11/pybind11.h>\nint add(int i, int j) { return i + j; }\nPYBIND11_MODULE(example, m) {\n    m.doc() = \"pybind11 example plugin\";\n    m.def(\"add\", &add, \"A function which adds two numbers\");\n}\n\"\"\"\n\n# Usage in Python after compilation:\n# import example\n# print(example.add(1, 2))\n\nprint(\"C++ Integration: pybind11 is the modern standard for bridging C++ and Python.\")\nprint(\"It provides seamless conversion between STL containers and Python types.\")\n"
            },
            {
                "title": "JavaScript JS",
                "filename": "03_JavaScript_JS.py",
                "description": "Pyodide brings the Python runtime to the browser via WebAssembly, ",
                "code": "# Integration - Python and JavaScript (Pyodide)\n\"\"\"\nPyodide brings the Python runtime to the browser via WebAssembly, \nallowing deep integration with JavaScript.\n\"\"\"\n\n# This code typically runs in a browser environment (like this dashboard!)\n# JavaScript calling Python:\n# const result = await pyodide.runPythonAsync(`\n#     import math\n#     math.sqrt(144)\n# `);\n\n# Python accessing JavaScript objects:\n\"\"\"\nfrom js import document, console, window\n\n# Manipulate DOM from Python\nelement = document.getElementById('my-id')\nelement.innerHTML = 'Set from Python!'\n\n# Call JS functions\nwindow.alert('Hello from Python via WebAssembly!')\n\"\"\"\n\nprint(\"JavaScript Integration: Pyodide/WebAssembly allows Python to run in browser context.\")\nprint(\"It can directly manipulate the DOM and exchange data with JS objects.\")\n"
            },
            {
                "title": "Rust PyO3",
                "filename": "04_Rust_PyO3.py",
                "description": "PyO3 provides Rust bindings for Python, including a macro-based ",
                "code": "# Integration - Python and Rust (PyO3)\n\"\"\"\nPyO3 provides Rust bindings for Python, including a macro-based \nDSL to define Python modules in Rust. It is extremely fast and safe.\n\nTypical Rust side code (lib.rs):\nuse pyo3::prelude::*;\n#[pyfunction]\nfn sum_as_string(a: usize, b: usize) -> PyResult<String> {\n    Ok((a + b).to_string())\n}\n#[pymodule]\nfn string_sum(_py: Python, m: &PyModule) -> PyResult<()> {\n    m.add_function(wrap_pyfunction!(sum_as_string, m)?)?;\n    Ok(())\n}\n\"\"\"\n\n# Usage in Python:\n# import string_sum\n# print(string_sum.sum_as_string(5, 20))\n\nprint(\"Rust Integration: PyO3 is the go-to for writing Python extensions in Rust.\")\nprint(\"It offers memory safety and performance comparable to C/C++ extensions.\")\n"
            },
            {
                "title": "Shell Subprocess",
                "filename": "05_Shell_Subprocess.py",
                "description": "The subprocess module allows you to spawn new processes, connect to their ",
                "code": "# Integration - Python and Shell (subprocess)\n\"\"\"\nThe subprocess module allows you to spawn new processes, connect to their \ninput/output/error pipes, and obtain their return codes.\n\"\"\"\nimport subprocess\nimport sys\n\n# 1. Run a simple command\nprint(\"--- Listing Directory ---\")\nif sys.platform == \"win32\":\n    subprocess.run([\"dir\"], shell=True)\nelse:\n    subprocess.run([\"ls\", \"-l\"])\n\n# 2. Capture output\nresult = subprocess.run([sys.executable, \"--version\"], capture_output=True, text=True)\nprint(f\"\\nCaptured Python Version: {result.stdout.strip()}\")\n\n# 3. Check for errors\ntry:\n    subprocess.run([\"false\"], check=True)\nexcept subprocess.CalledProcessError as e:\n    print(f\"\\nCommand failed with code: {e.returncode}\")\n"
            },
            {
                "title": "Java JPype",
                "filename": "06_Java_JPype.py",
                "description": "JPype is a library which allows Python programs full access to ",
                "code": "# Integration - Python and Java (JPype)\n\"\"\"\nJPype is a library which allows Python programs full access to \nJava class libraries. It is not a bridge but an integration at the JVM level.\n\"\"\"\n# import jpype\n# import jpype.imports\n# from jpype.types import *\n\n# # Start the JVM\n# try:\n#     jpype.startJVM(convertStrings=False)\n#     \n#     # Access standard Java classes\n#     from java.util import ArrayList\n#     \n#     java_list = ArrayList()\n#     java_list.add(\"Hello from Java\")\n#     java_list.add(123)\n#     \n#     print(f\"Java List size: {java_list.size()}\")\n#     print(f\"Element 0: {java_list.get(0)}\")\n#     \n#     jpype.shutdownJVM()\n# except Exception as e:\n#     print(f\"Java Error: {e}\")\n\nprint(\"Java Integration: JPype allows direct calling of Java APIs from Python.\")\nprint(\"It starts a JVM within the Python process for seamless interaction.\")\n"
            }
        ]
    }
];