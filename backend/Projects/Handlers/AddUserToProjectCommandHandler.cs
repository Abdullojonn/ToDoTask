namespace ToDoApp.Projects.Handlers;

public class AddUserToProjectCommandHandler(
    IProjectStorage projectStorage,
    IUserStorage userStorage,
    ProjectOwnerChecker projectOwnerChecker,
    Logger logger)
{
    public async Task HandleCommand(int projectId, int userId)
    {
        var project = await projectOwnerChecker.EnsureOwnerAsync(projectId);

        var user = await userStorage.FindUserByIdAsync(userId);

        if (user == null)
        {
            throw new ArgumentException($"Пользователь с id {userId} не найден");
        }

        if (await projectStorage.DoesUserHaveAccessToProjectAsync(projectId, userId))
        {
            throw new InvalidOperationException($"Пользователь {user.Id} уже добавлен в проект {project.Id}");
        }

        await projectStorage.AddUserToProjectAsync(projectId, userId);
        logger.LogInfo($"Пользователь {user.Id} добавлен в проект {project.Id}");
    }
}
