namespace ToDoApp.Projects.Handlers;

public class DeleteProjectCommandHandler(IProjectStorage projectStorage, Logger logger)
{
    public async Task<bool> HandleCommand(int id)
    {
        var project = await projectStorage.GetByIdAsync(id);
        
        if(project is null)
        {
            throw new ArgumentException($"Проект с id {id} не найден");
        }
        if(await projectStorage.HasTaskAsync(id))
        {
            throw new InvalidOperationException($"Невозможно удалить проект с id {id}, так как он содержит задачи");
        }
        var result = await projectStorage.RemoveProjectAsync(project);
        logger.LogInfo($"Удален проект {project.Id}");

        return result;
    }
}