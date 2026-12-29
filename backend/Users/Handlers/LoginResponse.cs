namespace ToDoApp.Users.Handlers;

public class LoginResponse
{
    public string Token { get; set; } = null!;
    public int UserId { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? LastName { get; set; }
    public string Role { get; set; } = nameof(UserRole.SimpleUser);
}
