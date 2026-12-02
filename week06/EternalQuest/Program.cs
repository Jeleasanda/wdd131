using System;

class Program
{
    static void Main(string[] args)
    {
        // EXCEEDING REQUIREMENTS: I added a feature that awards a Level Up and a title 
        // to the user for every 1000 points they earn. I also added extra error handling 
        // to prevent the program from crashing if the user types letters instead of numbers.

        GoalManager manager = new GoalManager();
        manager.Start();
    }
}
