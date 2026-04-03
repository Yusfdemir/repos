using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using CustomerManagement.data; // DbContext namespace
using CustomerManagement.Entities; // Customer entity
using CustomerManagement.DTOs; // CustomerDto
using AutoMapper;

namespace CustomerManagement.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CustomersController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly IMapper _mapper;

    public CustomersController(AppDbContext context, IMapper mapper)
    {
        _context = context;
        _mapper = mapper;
    }

    // GET: api/customers
// [HttpGet]
// public async Task<IActionResult> GetAll(int page = 1, int limit = 5)
// {
//     if (page < 1) page = 1;
//     if (limit < 1) limit = 5;

//     var totalCount = await _context.Customers.CountAsync();
//     var totalPages = (int)Math.Ceiling(totalCount / (double)limit);

//     var customers = await _context.Customers
//         .OrderBy(c => c.Id) // sıralama, isterseniz başka alan da olabilir
//         .Skip((page - 1) * limit)
//         .Take(limit)
//         .ToListAsync();

//     var dtoList = _mapper.Map<List<CustomerDto>>(customers);

//     return Ok(new
//     {
//         data = dtoList,
//         totalPages,
//         currentPage = page,
//         totalCount
//     });
// }
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var customers = await _context.Customers.ToListAsync();
        var dtoList = _mapper.Map<List<CustomerDto>>(customers);
        return Ok(dtoList);
    }

    // GET: api/customers/{id}
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var customer = await _context.Customers.FindAsync(id);
        if (customer == null) return NotFound();
        var dto = _mapper.Map<CustomerDto>(customer);
        return Ok(dto);
    }

    // POST: api/customers
    [HttpPost]
    public async Task<IActionResult> Create(CustomerDto dto)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        var customer = _mapper.Map<Customer>(dto);
        _context.Customers.Add(customer);
        await _context.SaveChangesAsync();

        var resultDto = _mapper.Map<CustomerDto>(customer);
        return Ok(resultDto);
    }

    // PUT: api/customers/{id}
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateCustomer(int id, [FromBody] CustomerDto customerDto)
    {
        if (customerDto == null)
            return BadRequest("CustomerDto is required.");

        // ID ile müşteri bul
        var customer = await _context.Customers.FindAsync(id);
        if (customer == null) return NotFound();

        // DTO alanlarını entity’ye ata
        customer.FirstName = customerDto.FirstName;
        customer.LastName = customerDto.LastName;
        customer.Email = customerDto.Email;
        customer.Phone = customerDto.Phone;
        customer.Address = customerDto.Address;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (Exception ex)
        {
            return StatusCode(500, new { message = "Güncelleme sırasında hata oluştu", details = ex.Message });
        }

        return Ok(customer);
    }
    
    // DELETE: api/customers/{id} (Soft delete)
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var customer = await _context.Customers.FindAsync(id);
        if (customer == null) return NotFound();

        //_context.Customers.Remove(customer);
        // Soft delete
        customer.IsDeleted = true;
        await _context.SaveChangesAsync();
        return Ok();
    }

    // GET: api/customers/deleted
    [HttpGet("deleted")]
    public async Task<IActionResult> GetDeleted()
    {
        var deletedCustomers = await _context.Customers
            .IgnoreQueryFilters()
            .Where(c => c.IsDeleted)
            .ToListAsync();

        var dtoList = _mapper.Map<List<CustomerDto>>(deletedCustomers);
        return Ok(dtoList);
    }
}