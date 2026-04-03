namespace CustomerManagement.data
{
    using CustomerManagement.Entities;
    using Microsoft.EntityFrameworkCore;

    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<Customer> Customers { get; set; }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Soft delete için global filter
            modelBuilder.Entity<Customer>().HasQueryFilter(c => !c.IsDeleted);
        }
    }
}
