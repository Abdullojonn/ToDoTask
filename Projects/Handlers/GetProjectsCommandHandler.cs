namespace ToDoApp.Projects.Handlers;

public class GetProjectsCommandHandler(IProjectStorage projectStorage, Logger logger)
{
    public async Task<List<ProjectResponse>> GetProjectsAsync()
    {
        List<Project> projects = await projectStorage.LoadProjectAsync();

        var response = projects
            .Select(project => ProjectMapping.MapToResponse(project))
            .ToList();

        return response;
    }
}