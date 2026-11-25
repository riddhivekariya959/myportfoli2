
#include <iostream>
using namespace std;

class Student
{
private:
    string name;
    int m1, m2, m3;
    int total;
    float percentage;

public:
    void getData()
    {
        cout << "Enter name: ";
        cin >> name;

        cout << "Enter marks of 3 subjects: ";
        cin >> m1 >> m2 >> m3;
    }

    void calculate()
    {
        total = m1 + m2 + m3;
        percentage = total / 3.0;
    }

    void display()
    {
        cout << "\nName: " << name;
        cout << "\nTotal: " << total;
        cout << "\nPercentage: " << percentage << "%";

        if (percentage >= 35)
        {
            cout << "\nResult: Pass";
        }
        else
        {
            cout << "\nResult: Fail";
        }
    }
};

int main()
{
    Student s1;

    s1.getData();
    s1.calculate();
    s1.display();

    return 0;
}

