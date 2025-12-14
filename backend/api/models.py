from django.db import models
import uuid

class Booking(models.Model):

    HALL_CHOICES = [
        ('Budhavihar', 'Budhavihar'),
        ('Nagarbhavan', 'Nagarbhavan'),
        ('Padmabhusan', 'Padmabhusan Dr Appasaheb Dharmadhikari Sabhagruha'),
    ]

    mobile = models.CharField(max_length=15)
    hall_name = models.CharField(max_length=100, choices=HALL_CHOICES)
    applicant_name = models.CharField(max_length=100)
    email = models.EmailField()
    purpose_of_use = models.CharField(max_length=255)

    rent = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    additional_charges = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2, editable=False)

    remark = models.TextField(blank=True)
    receipt_no = models.CharField(max_length=50)
    receipt_date = models.DateField()

    application_no = models.CharField(max_length=20, editable=False, unique=True)
    status = models.CharField(max_length=20, default='Confirm')

    start_date = models.DateField(auto_now_add=True)
    end_date = models.DateField(auto_now_add=True)

    def save(self, *args, **kwargs):
        if not self.application_no:
            self.application_no = "MBMC" + str(uuid.uuid4().int)[:10]
        self.total_amount = self.rent + self.additional_charges
        super().save(*args, **kwargs)

    def __str__(self):
        return self.applicant_name
