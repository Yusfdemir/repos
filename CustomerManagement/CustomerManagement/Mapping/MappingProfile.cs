using AutoMapper;
using CustomerManagement.Entities;
using CustomerManagement.DTOs;

namespace CustomerManagement.Mapping;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        CreateMap<CustomerDto, Customer>();
        CreateMap<Customer, CustomerDto>();
    }
}