using LeaveManagementAPI.Data;
using LeaveManagementAPI.DTOs;
using LeaveManagementAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace LeaveManagementAPI.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class LeaveController : ControllerBase
    {
        private readonly AppDbContext _context;

        public LeaveController(AppDbContext context)
        {
            _context = context;
        }

        [Authorize]
        [HttpPost("apply")]
        public IActionResult ApplyLeave(LeaveRequestDto request)
        {
            var employeeIdClaim = User.FindFirst("EmployeeId");

            if (employeeIdClaim == null)
            {
                return Unauthorized();
            }

            int employeeId = int.Parse(employeeIdClaim.Value);

            var leave = new LeaveRequest
            {
                StartDate = request.StartDate,
                EndDate = request.EndDate,
                Reason = request.Reason,
                EmployeeId = employeeId,
                Status = "Pending",
                AppliedDate = DateTime.Now
            };

            _context.LeaveRequests.Add(leave);
            _context.SaveChanges();

            return Ok(new
            {
                Message = "Leave applied successfully.",
                LeaveId = leave.Id
            });
        }
    }
}