using System.Security.Claims;
using LeaveManagementAPI.Data;
using LeaveManagementAPI.DTOs;
using LeaveManagementAPI.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace LeaveManagementAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MessageController : ControllerBase
    {
        private readonly AppDbContext _context;

        public MessageController(AppDbContext context)
        {
            _context = context;
        }
        [Authorize(Roles = "Manager")]
        [HttpPost("send")]
        public async Task<IActionResult> SendMessage(SendMessageDto dto)
        {
            var senderId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var receiver = await _context.Employees
                .FirstOrDefaultAsync(e => e.EmployeeId == dto.EmployeeId);

            if (receiver == null)
                return NotFound("Employee not found.");

            if (receiver.Id == senderId)
                return BadRequest("You cannot send messages to yourself.");

            var message = new Message
            {
                SenderId = senderId,
                ReceiverId = receiver.Id,
                Subject = dto.Subject.Trim(),
                Body = dto.Body.Trim(),
                IsRead = false,
                CreatedAt = DateTime.UtcNow
            };

            _context.Messages.Add(message);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                Message = "Message sent successfully."
            });
        }
        [Authorize]
        [HttpGet("inbox")]
        public async Task<IActionResult> Inbox()
        {
            var employeeId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var messages = await _context.Messages
                .Where(m => m.ReceiverId == employeeId)
                .Include(m => m.Sender)
                .OrderByDescending(m => m.CreatedAt)
                .Select(m => new MessageDto
                {
                    Id = m.Id,
                    Sender = m.Sender.Name,
                    Subject = m.Subject,
                    Body = m.Body,
                    IsRead = m.IsRead,
                    CreatedAt = m.CreatedAt
                })
                .ToListAsync();

            return Ok(messages);
        }
        [Authorize(Roles = "Manager")]
        [HttpGet("sent")]
        public async Task<IActionResult> Sent()
        {
            var senderId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var messages = await _context.Messages
                .Where(m => m.SenderId == senderId)
                .Include(m => m.Receiver)
                .OrderByDescending(m => m.CreatedAt)
                .Select(m => new
                {
                    m.Id,
                    Receiver = m.Receiver.Name,
                    ReceiverEmployeeId = m.Receiver.EmployeeId,
                    m.Subject,
                    m.Body,
                    m.IsRead,
                    m.CreatedAt
                })
                .ToListAsync();

            return Ok(messages);
        }
        [Authorize]
        [HttpPut("read/{id}")]
        public async Task<IActionResult> MarkAsRead(int id)
        {
            var employeeId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var message = await _context.Messages
                .FirstOrDefaultAsync(m => m.Id == id && m.ReceiverId == employeeId);

            if (message == null)
                return NotFound();

            message.IsRead = true;

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Marked as read."
            });
        }
        [Authorize]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var employeeId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var message = await _context.Messages.FirstOrDefaultAsync(m =>
                m.Id == id &&
                (m.SenderId == employeeId || m.ReceiverId == employeeId));

            if (message == null)
                return NotFound();

            _context.Messages.Remove(message);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Deleted successfully."
            });
        }
        [Authorize]
        [HttpGet("unread-count")]
        public async Task<IActionResult> UnreadCount()
        {
            var employeeId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var count = await _context.Messages
                .CountAsync(m =>
                    m.ReceiverId == employeeId &&
                    !m.IsRead);

            return Ok(new
            {
                Count = count
            });
        }
    
    }
}