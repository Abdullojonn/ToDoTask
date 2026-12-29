namespace ToDoApp.Users;

public class UserResponse
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? LastName { get; set; }
    public string Role { get; set; } = nameof(UserRole.SimpleUser);
}

public static class UserMapping
{
    public static UserResponse MapToResponse(this User user)
    {
        return new UserResponse
        {
            Id = user.Id,
            Name = user.Name,
            LastName = user.LastName,
            Role = user.Role.ToString(),
        };
    }
}
