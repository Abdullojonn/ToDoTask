using ToDoApp.Users.IdAcess;

namespace ToDoApp.Projects.Handlers;

public class CreateProjectCommandHandler(
    IProjectStorage projectStorage,
    ICurrentUserContext currentUserContext,
    Logger logger)
{
    public async Task<ProjectResponse> HandleCommand(CreateProjectCommand createProjectCommand)
    {
        string title = createProjectCommand.Title.Trim();

        if (string.IsNullOrWhiteSpace(title) || title.Length > 200)
        {
            throw new ArgumentException("Название проекта должно содержать от 1 до 200 символов");
        }

        string? description = createProjectCommand.Description?.Trim();

        if (description != null && description.Length > 200)
        {
            throw new ArgumentException("Описание проекта не может быть длиннее 200 символов");
        }

        int ownerId = currentUserContext.GetRequiredUserId();

        Project project = new Project
        {
            Title = title,
            Description = description,
            CreatedAt = DateTime.Now,
            OwnerId = ownerId,
        };

        await projectStorage.SaveProjectAsync(project);

        // Создатель сразу становится участником, иначе проект не попадёт в "мои проекты".
        await projectStorage.AddUserToProjectAsync(project.Id, ownerId);

        logger.LogInfo($"Пользователь {ownerId} создал проект {project.Id}");

        return project.MapToResponse();
    }
}
