using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ToDoApp.Tasks.Handlers;

namespace ToDoApp.Tasks;

[ApiController]
[Authorize]
[Route("api/tasks")]
public class TasksController(
    CreateTaskCommandHandler createTaskCommandHandler,
    GetTasksCommandHandler getTasksCommandHandler,
    DeleteTaskCommandHandler deleteTaskCommandHandler,
    DoneTaskCommandHandler doneTaskCommandHandler,
    SearchTasksCommandHandler searchTasksCommandHandler,
    SearchOverdueTasksCommandHandler searchOverdueTasksCommandHandler,
    EditTaskCommandHandler editTaskCommandHandler) : ControllerBase
{
    [HttpPost("create")]
    public async Task<ActionResult<TaskResponse>> Create([FromBody] CreateTaskCommand command)
    {
        try
        {
            var response = await createTaskCommandHandler.HandleCommand(command);
            return response;
        }
        catch (ArgumentException exception)
        {
            return BadRequest(new { error = exception.Message });
        }
        catch (InvalidOperationException exception)
        {
            return Conflict(new { error = exception.Message });
        }
        catch (UnauthorizedAccessException exception)
        {
            return StatusCode(403, new { error = exception.Message });
        }
    }

    [HttpGet("get/{projectId}")]
    public async Task<ActionResult<List<TaskResponse>>> Get(int projectId)
    {
        try
        {
            var tasks = await getTasksCommandHandler.Get(projectId);
            return Ok(tasks);
        }
        catch (ArgumentException exception)
        {
            return BadRequest(new { error = exception.Message });
        }
        catch (InvalidOperationException exception)
        {
            return Conflict(new { error = exception.Message });
        }
        catch (UnauthorizedAccessException excption)
        {
            return StatusCode(403, new { error = excption.Message });
        }
    }

    [HttpDelete("delete/{id}")]
    public async Task<ActionResult> Delete(int id)
    {
        try
        {
            await deleteTaskCommandHandler.DeleteTask(id);
            
            return Ok();
        }
        catch (ArgumentException exception)
        {
            return BadRequest(new { error = exception.Message });
        }
        catch (InvalidOperationException exception)
        {
            return Conflict(new { error = exception.Message });
        }
        catch (UnauthorizedAccessException exception)
        {
            return StatusCode(403, new { error = exception.Message });
        }
    }

    [HttpPatch("done/{id}")]
    public async Task<ActionResult> Done(int id)
    {
        try
        {
            await doneTaskCommandHandler.DoneTask(id);

            return Ok();
        }
        catch (ArgumentException exception)
        {
            return BadRequest(new { error = exception.Message });
        }
        catch (InvalidOperationException exception)
        {
            return Conflict(new { error = exception.Message });
        }
        catch (UnauthorizedAccessException exception)
        {
            return StatusCode(403, new { error = exception.Message });
        }
    }

    [HttpGet("search")]
    public async Task<ActionResult> Search(string title, int projectId)
    {
        try
        {
            var found = await searchTasksCommandHandler.HandleCommand(title, projectId);

            return Ok(found);
        }
        catch (ArgumentException exception)
        {
            return BadRequest(new { error = exception.Message });
        }
        catch (InvalidOperationException exception)
        {
            return Conflict(new { error = exception.Message });
        }
        catch (UnauthorizedAccessException exception)
        {
            return StatusCode( 403, new { error = exception.Message });
        }
    }

    [HttpGet("overdue")]
    public async Task<ActionResult> Overdue(int projectId)
    {
        try
        {
            var found = await searchOverdueTasksCommandHandler.HandleCommand(DateTime.Now, projectId);

            return Ok(found);
        }
        catch (ArgumentException exception)
        {
            return BadRequest(new { error = exception.Message });
        }
        catch (InvalidOperationException exception)
        {
            return Conflict(new { error = exception.Message });
        }
        catch (UnauthorizedAccessException exception)
        {
            return StatusCode(403, new { error = exception.Message });
        }
    }
    
    [HttpPut("edit/{id}")]
    public async Task<ActionResult> Edit(int id, [FromBody]EditTaskCommand editTask)
    {
        try
        {
            await editTaskCommandHandler.EditTask(id, editTask);

            return Ok();
        }
        catch (ArgumentException exception)
        {
            return BadRequest(new { error = exception.Message });
        }
        catch (InvalidOperationException exception)
        {
            return Conflict(new { error = exception.Message });
        }
        catch (UnauthorizedAccessException exception)
        {
            return StatusCode(403, new { error = exception.Message });
        }
    }
}
