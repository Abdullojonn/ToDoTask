namespace ToDoApp.Users.IdAcess;

public interface ICurrentUserContext
{
    int GetRequiredUserId();
    bool IsAdmin();
}
