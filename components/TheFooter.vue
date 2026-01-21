<script setup lang="ts">
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-vue-next'
</script>

<template>
  <footer class="relative bg-brand-red pt-10">
    <div class="container mx-auto px-6 pb-20 text-center">
      
      <h3 class="text-white font-display font-bold text-2xl mb-12">Mais sobre</h3>

      <div class="grid md:grid-cols-3 gap-6 mb-20 relative z-10">
        <div class="bg-white rounded-3xl p-8 shadow-xl transform hover:-translate-y-2 transition-transform">
          <h4 class="font-display font-bold text-xl mb-2">Fase Um</h4>
          <span class="text-xs text-gray-400 uppercase tracking-widest mb-4 block">Design & Conceito</span>
          <img src="https://placehold.co/200x200/FFFFFF/690A0A?text=Step+1" class="mx-auto mb-4 h-32 object-contain" alt="Step 1" />
          <p class="text-sm text-gray-500">Desenvolvimento dos croquis e aprovação dos tecidos.</p>
        </div>

        <div class="bg-white rounded-3xl p-8 shadow-xl transform hover:-translate-y-2 transition-transform delay-100">
           <h4 class="font-display font-bold text-xl mb-2">Fase Dois</h4>
           <span class="text-xs text-gray-400 uppercase tracking-widest mb-4 block">Produção</span>
           <img src="https://placehold.co/200x200/FFFFFF/690A0A?text=Step+2" class="mx-auto mb-4 h-32 object-contain" alt="Step 2" />
           <p class="text-sm text-gray-500">Confecção das peças com controle de qualidade rigoroso.</p>
        </div>

        <div class="bg-white rounded-3xl p-8 shadow-xl transform hover:-translate-y-2 transition-transform delay-200">
           <h4 class="font-display font-bold text-xl mb-2">Fase Três</h4>
           <span class="text-xs text-gray-400 uppercase tracking-widest mb-4 block">Entrega</span>
           <img src="https://placehold.co/200x200/FFFFFF/690A0A?text=Step+3" class="mx-auto mb-4 h-32 object-contain" alt="Step 3" />
           <p class="text-sm text-gray-500">Logística integrada e entrega em todo o território nacional.</p>
        </div>
      </div>

      <div class="mb-12">
        <h3 class="text-white font-display font-bold text-xl mb-4">Como comprar?</h3>
        <p class="text-white/80 max-w-2xl mx-auto text-sm">
          Entre em contato com nossos consultores. Desenvolvemos projetos exclusivos para sua empresa.
          Clique no botão abaixo para iniciar seu orçamento.
        </p>
      </div>

    </div>

    <div class="relative w-full bg-brand-dark pt-12">
       <div class="absolute top-0 left-0 w-full overflow-hidden leading-none -translate-y-[99%]">
          <svg class="relative block w-[calc(100%+1.3px)] h-[60px] md:h-[100px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
              <path d="M985.66,92.83C906.67,72,823.78,31,432.84,52.47,243.62,62.86,96.34,136.16,0,105.14V320H1200V105.14C1138.89,118.89,1053.48,110.74,985.66,92.83Z" class="fill-brand-dark transform rotate-180 origin-center scale-x-[-1]"></path>
          </svg>
       </div>

       <div class="container mx-auto px-6 py-8">
         <div class="flex flex-col md:flex-row justify-between items-center gap-6">
           <div class="flex items-center gap-2">
             <div class="w-6 h-6 bg-brand-red rounded flex items-center justify-center text-white text-xs font-bold">U</div>
             <span class="text-white font-bold text-lg">UFFIZI</span>
           </div>

           <div class="flex gap-8 text-gray-400 text-xs">
             <a href="#" class="hover:text-white transition-colors">HOME</a>
             <a href="#" class="hover:text-white transition-colors">PRODUTOS</a>
             <a href="#" class="hover:text-white transition-colors">CONTATO</a>
             <a href="#" class="hover:text-white transition-colors">PRIVACIDADE</a>
           </div>

           <div class="flex gap-4 text-gray-400">
             <Instagram class="w-4 h-4 hover:text-white cursor-pointer" />
             <Facebook class="w-4 h-4 hover:text-white cursor-pointer" />
             <Linkedin class="w-4 h-4 hover:text-white cursor-pointer" />
             <Twitter class="w-4 h-4 hover:text-white cursor-pointer" />
           </div>
         </div>
         
         <div class="border-t border-white/10 mt-8 pt-8 text-center md:text-left text-[10px] text-gray-600">
            © 2024 Uffizi Uniformes. All rights reserved. Design Recreation.
         </div>
       </div>
    </div>
  </footer>
</template>