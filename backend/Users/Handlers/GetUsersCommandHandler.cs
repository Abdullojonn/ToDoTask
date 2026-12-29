namespace ToDoApp.Users.Handlers;

public class GetUsersCommandHandler(IUserStorage userStorage)
{
    public async Task<List<UserResponse>> GetUsersAsync()
    {
        var users = await userStorage.LoadUsersAsync();

        return users
            .Select(user => user.MapToResponse())
            .ToList();
    }
}
