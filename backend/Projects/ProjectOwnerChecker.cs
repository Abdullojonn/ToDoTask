using ToDoApp.Users.IdAcess;

namespace ToDoApp.Projects;

public class ProjectOwnerChecker(IProjectStorage projectStorage, ICurrentUserContext currentUserContext)
{
    public async Task<Project> EnsureOwnerAsync(int projectId)
    {
        var project = await projectStorage.GetByIdAsync(projectId);

        if (project == null)
        {
            throw new ArgumentException($"Проект с id {projectId} не найден");
        }

        if (currentUserContext.IsAdmin())
        {
            return project;
        }

        if (project.OwnerId != currentUserContext.GetRequiredUserId())
        {
            throw new UnauthorizedAccessException("Управлять проектом может только его создатель");
        }

        return project;
    }
}
