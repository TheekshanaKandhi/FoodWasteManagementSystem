import PostDonationForm from '../PostDonationForm';

export default function PostDonationFormExample() {
  const handleSubmit = (data: any) => {
    console.log('Form submitted:', data);
    alert('Donation posted successfully!');
  };

  const handleCancel = () => {
    console.log('Form cancelled');
  };

  return (
    <div className="p-6">
      <PostDonationForm onSubmit={handleSubmit} onCancel={handleCancel} />
    </div>
  );
}