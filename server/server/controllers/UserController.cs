using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UserController : ControllerBase
{
    [HttpGet("getall")]
    public IActionResult GetAll()
    {
        var users = new[]
        {
            new
            {
                Id = 1,
                Username = "Paras",
                Email = "paras@gmail.com"
            },

            new
            {
                Id = 2,
                Username = "Admin",
                Email = "admin@gmail.com"
            }
        };

        return Ok(users);
    }
}