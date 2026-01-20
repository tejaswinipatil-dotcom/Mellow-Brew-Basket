import coffeeSpread from '@/assets/coffee-spread.jpg';
import { Clock, Award, Heart } from 'lucide-react';

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">About Bean & Brew</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Where passion meets perfection in every cup
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-foreground">Our Story</h3>
              <p className="text-muted-foreground leading-relaxed">
                Founded in 2018, Bean & Brew began as a small neighborhood cafe with a big dream: 
                to serve exceptional coffee while creating a warm, welcoming space for our community. 
                We source our beans directly from sustainable farms, ensuring every cup supports 
                both amazing flavor and ethical practices.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our skilled baristas are passionate about their craft, taking pride in every espresso 
                shot pulled and every latte art design. We believe that great coffee brings people 
                together, creating moments of connection and joy.
              </p>
            </div>
            <div className="relative">
              <img 
                src={coffeeSpread} 
                alt="Coffee and pastries spread" 
                className="rounded-lg shadow-lg w-full h-96 object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-coffee-brown/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-coffee-brown" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Fresh Daily</h4>
              <p className="text-muted-foreground">
                We bake our pastries fresh every morning and roast our coffee beans in small batches for optimal flavor.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-coffee-brown/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-coffee-brown" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Quality First</h4>
              <p className="text-muted-foreground">
                We use only premium ingredients and sustainable practices to ensure the highest quality in every item.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-coffee-brown/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-coffee-brown" />
              </div>
              <h4 className="text-xl font-semibold mb-2">Community Love</h4>
              <p className="text-muted-foreground">
                We're proud to be a gathering place where neighbors become friends over great coffee and conversation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};