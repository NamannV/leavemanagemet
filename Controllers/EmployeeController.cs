using LeaveManagementAPI.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace LeaveManagementAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize(Roles = "Manager")]
    public class EmployeeController : ControllerBase
    {
        private readonly AppDbContext _context;

        public EmployeeController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<IActionResult> GetEmployees(string? search = "")
        {
            var query = _context.Employees.AsQueryable();

            if (!string.IsNullOrWhiteSpace(search))
            {
                search = search.ToLower();

                query = query.Where(e =>
                    e.Name.ToLower().Contains(search) ||
                    e.Email.ToLower().Contains(search) ||
                    e.EmployeeId.ToLower().Contains(search));
            }

            var employees = await query
                .OrderBy(e => e.Name)
                .Select(e => new
                {
                    e.Id,
                    e.EmployeeId,
                    e.Name,
                    e.Email,
                    e.Department,
                    e.Role
                })
                .ToListAsync();

            return Ok(employees);
        }
    }
}