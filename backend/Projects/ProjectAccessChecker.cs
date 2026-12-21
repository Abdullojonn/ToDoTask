using ToDoApp.Users.IdAcess;

namespace ToDoApp.Projects;

public class ProjectAccessChecker(IProjectStorage projectStorage, ICurrentUserContext currentUserContext)
{
    public async Task EnsureAccessAsync(int projectId)
    {
        var project = await projectStorage.GetByIdAsync(projectId);

        if(project == null)
        {
            throw new ArgumentException("Project does not exist");
        }

        if (currentUserContext.IsAdmin())
        {
            return;
        }

        if(!await projectStorage.DoesUserHaveAccessToProjectAsync(projectId, currentUserContext.GetRequiredUserId()))
        {
            throw new UnauthorizedAccessException("User does not have access to this project");
        }
    }
}