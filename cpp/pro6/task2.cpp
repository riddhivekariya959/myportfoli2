
#include <iostream>
using namespace std;

class Bank
{
private:
    float balance;

public:
    void getBalance()
    {
        cout << "Enter initial balance: ";
        cin >> balance;
    }

    void deposit()
    {
        float amount;

        cout << "Enter deposit amount: ";
        cin >> amount;

        balance = balance + amount;

        cout << "Amount deposited successfully";
    }

    void withdraw()
    {
        float amount;

        cout << "\nEnter withdrawal amount: ";
        cin >> amount;

        if (amount <= balance)
        {
            balance = balance - amount;
            cout << "Amount withdrawn successfully";
        }
        else
        {
            cout << "Insufficient balance";
        }
    }

    void display()
    {
        cout << "\nFinal Balance: " << balance;
    }
};

int main()
{
    Bank b1;

    b1.getBalance();
    b1.deposit();
    b1.withdraw();
    b1.display();

    return 0;
}

