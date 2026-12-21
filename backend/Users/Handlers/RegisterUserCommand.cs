namespace ToDoApp.Users.Handlers;

public class RegisterUserCommand
{
    public string? Name {get; set;} = null;

    public string? Password {get; set;}
    public string? LastName {get; set;} = null;
}