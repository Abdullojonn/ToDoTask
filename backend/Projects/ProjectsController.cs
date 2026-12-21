using ToDoApp.Tasks;
using ToDoApp.Users;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ToDoApp.Projects.Handlers;
namespace ToDoApp.Projects;

[ApiController]
[Authorize]
[Route("api/projects")]

public class ProjectsController(
    CreateProjectCommandHandler createProjectCommandHandler, 
    GetProjectByIdCommandHandler getProjectByIdCommandHandler,
    GetProjectsCommandHandler getProjectsCommandHandler, 
    EditProjectCommandHandler editProjectCommandHandler,
    DeleteProjectCommandHandler deleteProjectCommandHandler,
    AddUserToProjectCommandHandler addUserToProjectCommandHandler,
    RemoveUserFromProjectCommandHandler removeUserFromProjectCommandHandler,
    GetMyProjectsCommandHandler getMyProjectsCommandHandler
    ) : ControllerBase
{
    [Authorize(Roles = "Admin")]
    [HttpPost("create")]
    public async Task<ActionResult<ProjectResponse>> Create([FromBody] CreateProjectCommand command)
    {
        try
        {
            var response = await createProjectCommandHandler.HandleCommand(command);
            return response;
        }
        catch (ArgumentException exception)
        {
            return BadRequest(new { error = exception.Message });
        }
        catch (InvalidOperationException exception)
        {
            return Conflict(new { error = exception.Message});
        }
    }

    [Authorize(Roles = "Admin")]
    [HttpGet("get")]
    public async Task<ActionResult<List<ProjectResponse>>> Get()
    {
        try
        {
            var response = await getProjectsCommandHandler.GetProjectsAsync();
            return Ok(response);
        }
        catch (ArgumentException exception)
        {
            return BadRequest(new { error = exception.Message });
        }
        catch (InvalidOperationException exception)
        {
            return Conflict(new { error = exception.Message});
        }
    }

    [Authorize(Roles = "Admin")]
    [HttpGet("get/{id}")]
    public async Task<ActionResult<ProjectResponse>> GetById(int id)
    {
        try
        {
            var response = await getProjectByIdCommandHandler.GetProjectResponseAsync(id);
            return Ok(response);
        }
        catch (ArgumentException exception)
        {
            return BadRequest(new { error = exception.Message });
        }
        catch (InvalidOperationException exception)
        {
            return Conflict(new { error = exception.Message});
        }
    }

    [Authorize(Roles = "Admin")]
    [HttpPut("edit/{id}")]
    public async Task<ActionResult> Edit(int id, [FromBody] EditProjectCommand command)
    {
        try
        {
            await editProjectCommandHandler.HandleCommand(id, command);
            return Ok();
        }
        catch (ArgumentException exception)
        {
            return BadRequest(new { error = exception.Message });
        }
        catch (InvalidOperationException exception)
        {
            return Conflict(new { error = exception.Message});
        }
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete("delete/{id}")]
    public async Task<ActionResult> Delete(int id)
    {
        try
        {
            await deleteProjectCommandHandler.HandleCommand(id);
            return Ok();
        }
        catch (ArgumentException exception)
        {
            return BadRequest(new { error = exception.Message });
        }
        catch (InvalidOperationException exception)
        {
            return Conflict(new { error = exception.Message});
        }
    }

    [Authorize(Roles = "Admin")]
    [HttpPost("{projectId}/users/{userId}")]
    public async Task<ActionResult> AddUserToProject(int projectId, int userId)
    {
        try
        {
            await addUserToProjectCommandHandler.HandleCommand(projectId, userId);
            return Ok();
        }
        catch (ArgumentException exception)
        {
            return BadRequest(new { error = exception.Message });
        }
        catch (InvalidOperationException exception)
        {
            return Conflict(new { error = exception.Message});
        }
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete("{projectId}/users/{userId}")]
    public async Task<ActionResult> RemoveUserFromProject(int projectId, int userId)
    {
        try
        {
            await removeUserFromProjectCommandHandler.HandleCommand(projectId, userId);
            return Ok();
        }
        catch (ArgumentException exception)
        {
            return BadRequest(new { error = exception.Message });
        }
        catch (InvalidOperationException exception)
        {
            return Conflict(new { error = exception.Message});
        }
    }

    [HttpGet("my-projects")]
    public async Task<ActionResult<List<ProjectResponse>>> GetMyProjects()
    {
        try
        {
            var response = await getMyProjectsCommandHandler.GetMyProjectsAsync();
            return Ok(response);
        }
        catch (ArgumentException exception)
        {
            return BadRequest(new { error = exception.Message });
        }
        catch (InvalidOperationException exception)
        {
            return Conflict(new { error = exception.Message});
        }
    }
}