
import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useAdminApi } from '@/hooks/use-admin-api';

interface CompanyInfo {
  section: string;
  title?: string;
  titlePt?: string;
  content?: string;
  contentPt?: string;
  metadata?: any;
}

export function AdminCompany() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const api = useAdminApi();
  const [formData, setFormData] = useState<{ [key: string]: CompanyInfo }>({});

  const { data: companyInfo, isLoading } = useQuery<CompanyInfo[]>({
    queryKey: ['/api/admin/company'],
    queryFn: () => api.get('/api/admin/company'),
  });

  const updateMutation = useMutation({
    mutationFn: async (data: CompanyInfo[]) => {
      return api.post('/api/admin/company', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/company'] });
      toast({ title: 'Información actualizada correctamente' });
    },
    onError: () => {
      toast({ title: 'Error al actualizar la información', variant: 'destructive' });
    },
  });

  useEffect(() => {
    if (companyInfo) {
      const mapped = companyInfo.reduce((acc, info) => {
        acc[info.section] = info;
        return acc;
      }, {} as { [key: string]: CompanyInfo });
      setFormData(mapped);
    }
  }, [companyInfo]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dataArray = Object.values(formData);
    updateMutation.mutate(dataArray);
  };

  const updateSection = (section: string, field: string, value: string) => {
    setFormData({
      ...formData,
      [section]: {
        ...formData[section],
        section,
        [field]: value
      }
    });
  };

  if (isLoading) {
    return <div className="text-center py-8">Cargando información...</div>;
  }

  const sections = [
    {
      key: 'hero',
      title: 'Sección Hero',
      description: 'Contenido principal de la página de inicio',
      fields: [
        { field: 'title', label: 'Título Principal (Español)' },
        { field: 'titlePt', label: 'Título Principal (Portugués)' },
        { field: 'content', label: 'Descripción (Español)' },
        { field: 'contentPt', label: 'Descripción (Portugués)' },
      ]
    },
    {
      key: 'about',
      title: 'Sobre Nosotros',
      description: 'Información sobre la barbería',
      fields: [
        { field: 'title', label: 'Título de Sección (Español)' },
        { field: 'titlePt', label: 'Título de Sección (Portugués)' },
        { field: 'content', label: 'Contenido (Español)' },
        { field: 'contentPt', label: 'Contenido (Portugués)' },
      ]
    }
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {sections.map((section) => (
        <Card key={section.key}>
          <CardHeader>
            <CardTitle>{section.title}</CardTitle>
            <CardDescription>{section.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {section.fields.map((field) => (
              <div key={field.field}>
                <Label htmlFor={`${section.key}-${field.field}`}>
                  {field.label}
                </Label>
                {field.field.includes('content') ? (
                  <Textarea
                    id={`${section.key}-${field.field}`}
                    value={formData[section.key]?.[field.field as keyof CompanyInfo] as string || ''}
                    onChange={(e) => updateSection(section.key, field.field, e.target.value)}
                    rows={4}
                  />
                ) : (
                  <Input
                    id={`${section.key}-${field.field}`}
                    value={formData[section.key]?.[field.field as keyof CompanyInfo] as string || ''}
                    onChange={(e) => updateSection(section.key, field.field, e.target.value)}
                  />
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      ))}

      <div className="flex justify-end">
        <Button type="submit" disabled={updateMutation.isPending}>
          {updateMutation.isPending ? 'Guardando...' : 'Guardar Información'}
        </Button>
      </div>
    </form>
  );
}
