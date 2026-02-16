import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { useToast } from '../hooks/use-toast';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import logo from '../assets/Logos PNG - Vai Ter Play_Logotipo-02 (1).png';
import loginImage from '../assets/23d74f35-26f6-49bd-9d7a-06996653420f (1).png';

const Login = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha email e senha.",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);

    // Simulate login (mock)
    setTimeout(() => {
      toast({
        title: "Login realizado com sucesso! 🎉",
        description: "Redirecionando para o painel...",
      });
      
      // Store mock session
      localStorage.setItem('vtp_session', JSON.stringify({
        email: formData.email,
        loginTime: new Date().toISOString()
      }));

      setIsLoading(false);
      // Navigate to dashboard (to be created)
      navigate('/');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex">
      {/* Image Section - 2/3 */}
      <div className="hidden lg:block lg:w-2/3 relative overflow-hidden">
        <img 
          src={loginImage}
          alt="Área de login VaiTerPlay - Sistema de agendamento de quadras"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Login Form Section - 1/3 */}
      <div className="w-full lg:w-1/3 flex items-center justify-center bg-gradient-to-br from-gray-50 via-orange-50/30 to-blue-50/30 py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md space-y-8">
        {/* Logo */}
        <div className="text-center">
          <img 
            src={logo}
            alt="VaiTerPlay"
            className="h-16 w-auto mx-auto mb-6"
          />
          <h2 className="text-3xl font-bold text-gray-900">
            Área do Gestor
          </h2>
          <p className="mt-2 text-gray-600">
            Entre com suas credenciais para acessar o painel
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700 font-medium">
                Email
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="seu@email.com"
                  className="pl-10 h-12 border-gray-300 focus:border-[#ff8219] focus:ring-[#ff8219]"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-700 font-medium">
                Senha
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="pl-10 pr-10 h-12 border-gray-300 focus:border-[#ff8219] focus:ring-[#ff8219]"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember"
                  name="remember"
                  type="checkbox"
                  className="h-4 w-4 text-[#ff8219] focus:ring-[#ff8219] border-gray-300 rounded"
                />
                <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                  Lembrar-me
                </label>
              </div>

              <div className="text-sm">
                <a href="#" className="font-medium text-[#ff8219] hover:text-[#e67415]">
                  Esqueceu a senha?
                </a>
              </div>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#ff8219] hover:bg-[#e67415] text-white font-semibold h-12 text-base rounded-lg transition-all duration-300 hover:shadow-lg disabled:opacity-50"
            >
              {isLoading ? "Entrando..." : "Entrar"}
            </Button>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">ou</span>
              </div>
            </div>

            {/* Back to Home */}
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate('/')}
              className="w-full border-2 border-gray-300 text-gray-700 hover:bg-gray-50 font-medium h-12 rounded-lg"
            >
              Voltar para o site
            </Button>
          </form>
        </div>

        {/* Sign Up Link */}
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Ainda não tem uma conta?{' '}
            <a href="#" className="font-medium text-[#ff8219] hover:text-[#e67415]">
              Solicite uma demonstração
            </a>
          </p>
        </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
