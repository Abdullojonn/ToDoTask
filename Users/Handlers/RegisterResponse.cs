namespace ToDoApp.Users.Handlers;

public class RegisterResponse
{
    public int Id { get; internal set; }
    public string Name { get; internal set; }
    public string? LastName { get; internal set; }
}