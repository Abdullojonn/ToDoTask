namespace ToDoApp.Projects;

public static class ProjectMapping
{
    public static ProjectResponse MapToResponse(this Project project)
    {
        return new ProjectResponse
        {
            Id = project.Id,
            Title = project.Title,
            Description = project.Description,
            CreatedAt = project.CreatedAt,
            OwnerId = project.OwnerId,
        };
    }
}
