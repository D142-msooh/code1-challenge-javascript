# code1-challenge-javascript
Prerequisite
1. Create a repository on your GitHub account.
2. Use Javascript to wire down the solution.
NB: Use one folder, with 3 files for each solution. Please note that a single file should only hold one solution.
3. Push the solution to the above repository once done.
4. Submit the repository link for grading.

##### INTRODUCTION
This project contains **three standalone javascript programs ran in node.js** designed to practice fundamental programming concepts such as CONDITIONAL STATEMENTS, FUNCTIONS, and ARITHMETIC OPERATORS.  

The programs included are:  
1. **Student Grade Calculator**
2. **Speed Detector** 
3. **Net Salary Calculator (Kenya, 2025)** 

Each program is written in **JavaScript** and runs on **Node.js**.

##### CHALLENGE ONE

## (1) STUDENT GRADE CALCULATOR

### Description
This program takes a student’s marks (0–100) and outputs their grade based on the following scale:

- **A** → marks greater than 79  
- **B** → marks between 60 and 79  
- **C** → marks between 49 and 59  
- **D** → marks between 40 and 49  
- **E** → marks less than 40  

If the input is **invalid** (less than 0 or greater than 100), an error message is displayed.

# Example
**console.log StudentGrade(85)
> node studgrade.js
Grade: A

##### CHALLENGE TWO

## (2)SPEED DETECTOR

### Description

This program checks the speed of a car against the speed limit (70 km/h).

**If the car’s speed is below 70, it prints "OK"**.

**If the car’s speed is above 70, it calculates demerit points**.

**1 point is added for every 5 km/h above 70**.

**If the driver accumulates more than 12 points, it prints "License suspended"**.

# Example
console.log CheckSpeed(60)
> node speedDet.js
"OK"

##### CHALLENGE THREE

## (3)NET SALARY CALCULATOR

### Description

This program calculates an individual’s Net Salary in Kenya by applying statutory deductions based on the most recent 2025 guidelines.

# Statutory Rates Used
**PAYE (Tax Bands – Monthly)

**First KES 24,000 → 10%**

**Next KES 8,333 → 25%

**Next KES 467,667 → 30%**

**Next KES 300,000 → 32.5%

**Above KES 800,000 → 35%**

**Personal Relief: KES 2,400/month

**SHIF (formerly NHIF)**

**Rate: 2.75% of Gross Salary

**Minimum: KES 300/month**

**NSSF

**Rate: 6% of Gross Salary**

Maximum Deduction (Employee): KES 4,320/month

# Example
console.log("SHIF:", result.shif)
> node netsal.js
1650.00

##### PUSH REPOSITORY
Here, you will push your created repository after completing all the tasks.
this can be done by:

--bash
git push origin ...., according to location of your repository.