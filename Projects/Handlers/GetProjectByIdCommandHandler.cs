using ToDoApp.Tasks;

namespace ToDoApp.Projects.Handlers;

public class GetProjectByIdCommandHandler(IProjectStorage projectStorage, Logger logger)
{
    public async Task<ProjectResponse> GetProjectResponseAsync(int id)
    {
        Project? project = await projectStorage.GetByIdAsync(id);

        if(project is null)
        {
            logger.LogError($"Проэкт с id {id} не найден.");
            throw new ArgumentException($"Проэкт с id {id} не найден.");
        }

        return ProjectMapping.MapToResponse(project);
    }
}