namespace ToDoApp.Projects.Handlers;

public class DeleteProjectCommandHandler(
    IProjectStorage projectStorage,
    ProjectOwnerChecker projectOwnerChecker,
    Logger logger)
{
    public async Task<bool> HandleCommand(int id)
    {
        var project = await projectOwnerChecker.EnsureOwnerAsync(id);

        if (await projectStorage.HasTaskAsync(id))
        {
            throw new InvalidOperationException($"Невозможно удалить проект с id {id}, так как он содержит задачи");
        }

        var result = await projectStorage.RemoveProjectAsync(project);
        logger.LogInfo($"Удален проект {project.Id}");

        return result;
    }
}
