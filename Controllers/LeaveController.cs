using System.Security.Claims;
using LeaveManagementAPI.Data;
using LeaveManagementAPI.DTOs;
using LeaveManagementAPI.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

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

        [HttpPost("apply")]
        public IActionResult ApplyLeave(LeaveRequestDto request)
        {
            var employeeIdValue = User.FindFirstValue(ClaimTypes.NameIdentifier);

            if (string.IsNullOrEmpty(employeeIdValue))
                return Unauthorized();

            var employeeId = int.Parse(employeeIdValue);

            var leave = new LeaveRequest
            {
                StartDate = DateTime.SpecifyKind(request.StartDate, DateTimeKind.Utc),
                EndDate = DateTime.SpecifyKind(request.EndDate, DateTimeKind.Utc),
                Reason = request.Reason,
                EmployeeId = employeeId,
                Status = "Pending",
                AppliedDate = DateTime.UtcNow
            };

            _context.LeaveRequests.Add(leave);
            _context.SaveChanges();

            return Ok(new
            {
                Message = "Leave applied successfully.",
                LeaveId = leave.Id
            });
        }
        [Authorize]
        [HttpGet("my")]
        public IActionResult GetMyLeaves()
        {
            var employeeId = int.Parse(
                User.FindFirstValue(ClaimTypes.NameIdentifier)!
            );

            var leaves = _context.LeaveRequests
                .Where(l => l.EmployeeId == employeeId)
                .OrderByDescending(l => l.AppliedDate)
                .Select(l => new
                {
                    l.Id,
                    l.StartDate,
                    l.EndDate,
                    l.Reason,
                    l.Status,
                    l.AppliedDate
                })
                .ToList();

            return Ok(leaves);
        }
        [Authorize(Roles = "Manager")]
        [HttpGet("pending")]
        public IActionResult GetPendingLeaves()
        {
            Console.WriteLine("GetPendingLeaves endpoint hit");

            var leaves = _context.LeaveRequests
                .Include(l => l.Employee)
                .Where(l => l.Status == "Pending")
                .Select(l => new LeaveResponseDto
                {
                    Id = l.Id,
                    EmployeeName = l.Employee.Name,
                    StartDate = l.StartDate,
                    EndDate = l.EndDate,
                    Reason = l.Reason,
                    Status = l.Status,
                    AppliedDate = l.AppliedDate
                })
                .ToList();

            Console.WriteLine($"Pending leaves count: {leaves.Count}");

            return Ok(leaves);
        }

        [Authorize(Roles = "Manager")]
        [HttpPut("approve/{id}")]
        public IActionResult ApproveLeave(int id)
        {
            var leave = _context.LeaveRequests.FirstOrDefault(l => l.Id == id);

            if (leave == null)
            {
                return NotFound(new
                {
                    Message = "Leave request not found."
                });
            }

            leave.Status = "Approved";

            _context.SaveChanges();

            return Ok(new
            {
                Message = "Leave approved successfully."
            });
        }
        [Authorize(Roles = "Manager")]
        [HttpPut("reject/{id}")]
        public IActionResult RejectLeave(int id)
        {
            var leave = _context.LeaveRequests.FirstOrDefault(l => l.Id == id);

            if (leave == null)
            {
                return NotFound(new
                {
                    Message = "Leave request not found."
                });
            }

            leave.Status = "Rejected";

            _context.SaveChanges();

            return Ok(new
            {
                Message = "Leave rejected successfully."
            });
        }
    }
}