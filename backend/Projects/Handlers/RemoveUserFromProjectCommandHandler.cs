namespace ToDoApp.Projects.Handlers;

public class RemoveUserFromProjectCommandHandler(
    IProjectStorage projectStorage,
    ProjectOwnerChecker projectOwnerChecker,
    Logger logger)
{
    public async Task HandleCommand(int projectId, int userId)
    {
        var project = await projectOwnerChecker.EnsureOwnerAsync(projectId);

        if (project.OwnerId == userId)
        {
            throw new InvalidOperationException("Нельзя удалить создателя из его собственного проекта");
        }

        var removeResult = await projectStorage.RemoveUserFromProjectAsync(projectId, userId);

        if (!removeResult)
        {
            throw new ArgumentException($"Пользователь {userId} не найден в проекте {project.Id}");
        }

        logger.LogInfo($"Пользователь {userId} удален из проекта {project.Id}");
    }
}
