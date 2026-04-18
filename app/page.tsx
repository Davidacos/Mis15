import MediaUploader from '@/components/media-uploader';

export const metadata = {
  title: 'Celebra mis 15 años - Recuerdos Medievales',
  description: 'Sube y comparte tus fotos de la celebración de mis 15 años',
};

export default function Home() {
  return <MediaUploader />;
}
