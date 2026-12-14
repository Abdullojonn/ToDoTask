namespace ToDoApp.Projects.Handlers;

public class RemoveUserFromProjectCommandHandler(IProjectStorage projectStorage, Logger logger)
{
    public async Task HandleCommand(int projectId, int userId)
    {
        var project = await projectStorage.GetByIdAsync(projectId);

        if(project == null)
        {
            throw new ArgumentException($"Проект с id {projectId} не найден");
        }

        var removeResult = await projectStorage.RemoveUserFromProjectAsync(projectId, userId);

        if(!removeResult)
        {
            throw new ArgumentException($"Пользователь {userId} не найден в проекте {project.Id}");
        }

        logger.LogInfo($"Пользователь {userId} удален из проекта {project.Id}");
    }
}