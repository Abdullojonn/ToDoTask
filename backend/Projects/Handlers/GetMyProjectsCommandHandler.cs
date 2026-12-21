using ToDoApp.Users.IdAcess;

namespace ToDoApp.Projects.Handlers;

public class GetMyProjectsCommandHandler(IProjectStorage projectStorage, ICurrentUserContext currentUserContext)
{
    public async Task<List<ProjectResponse>> GetMyProjectsAsync()
    {
        List<Project> projects = await projectStorage.LoadProjectByUserIdAsync(currentUserContext.GetRequiredUserId());

        var response = projects
            .Select(project => ProjectMapping.MapToResponse(project))
            .ToList();

        return response;
    }
}