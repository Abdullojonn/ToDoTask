namespace ToDoApp.Projects.Handlers;

public class GetProjectByIdCommandHandler(
    IProjectStorage projectStorage,
    ProjectAccessChecker projectAccessChecker,
    Logger logger)
{
    public async Task<ProjectResponse> GetProjectResponseAsync(int id)
    {
        await projectAccessChecker.EnsureAccessAsync(id);

        Project? project = await projectStorage.GetByIdAsync(id);

        if (project is null)
        {
            logger.LogError($"Проект с id {id} не найден.");
            throw new ArgumentException($"Проект с id {id} не найден.");
        }

        return ProjectMapping.MapToResponse(project);
    }
}
