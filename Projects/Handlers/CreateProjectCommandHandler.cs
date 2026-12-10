using ToDoApp.Tasks;
using ToDoApp.Users;

namespace ToDoApp.Projects.Handlers;

public class CreateProjectCommandHandler(IProjectStorage projectStorage, Logger logger)
{
    public async Task<ProjectResponse> HandleCommand(CreateProjectCommand createProjectCommand)
    {
        string title = createProjectCommand.Title.Trim();

        if(string.IsNullOrWhiteSpace(title) || title.Length > 200)
        {
            throw new ArgumentException("Название проекта должно содержать от 1 до 200 символов");
        }

        string? description = createProjectCommand.Description?.Trim();

        if(description != null && description.Length > 200)
        {
            throw new ArgumentException("Описание проекта не может быть длиннее 200 символов");
        }

        Project project = new Project();
        project.Title = title;
        project.Description = description;
        project.CreatedAt = DateTime.Now;

        await projectStorage.SaveProjectAsync(project);
        logger.LogInfo($"Создан проект {project.Id}");

        return new ProjectResponse
        {
            Id = project.Id,
            Title = project.Title,
            Description = project.Description,
        };
    }
}