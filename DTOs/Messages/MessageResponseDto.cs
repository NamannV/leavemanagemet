namespace LeaveManagementAPI.DTOs
{
    public class MessageResponseDto
    {
        public int Id { get; set; }

        public string Subject { get; set; } = string.Empty;

        public string Content { get; set; } = string.Empty;

        public DateTime SentAt { get; set; }

        public bool IsRead { get; set; }

        public string EmployeeName { get; set; } = string.Empty;
    }
}