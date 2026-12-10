namespace ToDoApp.Projects.Handlers;

public class EditProjectCommandHandler(IProjectStorage projectStorage, Logger logger)
{
    public async Task HandleCommand(int id, EditProjectCommand command)
    {
        var project = await projectStorage.GetByIdAsync(id);
        
        if(project is null)
        {
            throw new ArgumentException($"Проект с id {id} не найден");
        }

        string title = command.Title.Trim();

        if(string.IsNullOrWhiteSpace(title) || title.Length > 200)
        {
            throw new ArgumentException("Название проекта должно содержать от 1 до 200 символов");
        }

        string ? description = command.Description?.Trim();

        if(description is not null && description.Length > 200)
        {
            throw new ArgumentException("Описание проекта должно содержать от 1 до 200 символов");
        }

        project.Title = title;
        project.Description = description;

        logger.LogInfo($"Изменен проект {project.Id}");

        await projectStorage.EditProjectAsync(project);
    }
}