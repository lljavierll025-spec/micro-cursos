"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from 'next/navigation'
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, CheckCircle, XCircle, Trophy, AlertCircle } from 'lucide-react'
import { getSession } from "@/lib/session"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function QuizPage() {
  const router = useRouter()
  const params = useParams()
  const { courseId, lessonId } = params
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [respuestas, setRespuestas] = useState<Record<number, number>>({})
  const [submitted, setSubmitted] = useState(false)
  const [resultado, setResultado] = useState<any>(null)

  useEffect(() => {
    const sessionUser = getSession()
    if (!sessionUser) {
      router.push('/login')
      return
    }
    setUser(sessionUser)
    setLoading(false)
  }, [router])

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center">Cargando...</div>
  }

  // Datos de ejemplo
  const cuestionario = {
    id: 1,
    titulo: "Quiz: ¿Qué es React?",
    descripcion: "Evalúa tu comprensión sobre los conceptos básicos de React",
    intentosPermitidos: 3,
    puntajeMinimo: 70,
    intentosRealizados: 0,
    preguntas: [
      {
        id: 1,
        textoPregunta: "¿Qué es React?",
        tipoPregunta: "MULTIPLE",
        puntaje: 25,
        opciones: [
          { id: 1, textoOpcion: "Un framework de JavaScript", esCorrecta: false },
          { id: 2, textoOpcion: "Una biblioteca de JavaScript para construir UI", esCorrecta: true },
          { id: 3, textoOpcion: "Un lenguaje de programación", esCorrecta: false },
          { id: 4, textoOpcion: "Un servidor web", esCorrecta: false }
        ]
      },
      {
        id: 2,
        textoPregunta: "React fue desarrollado por:",
        tipoPregunta: "MULTIPLE",
        puntaje: 25,
        opciones: [
          { id: 5, textoOpcion: "Google", esCorrecta: false },
          { id: 6, textoOpcion: "Facebook", esCorrecta: true },
          { id: 7, textoOpcion: "Microsoft", esCorrecta: false },
          { id: 8, textoOpcion: "Apple", esCorrecta: false }
        ]
      },
      {
        id: 3,
        textoPregunta: "React utiliza componentes para construir interfaces de usuario",
        tipoPregunta: "VERDADERO_FALSO",
        puntaje: 25,
        opciones: [
          { id: 9, textoOpcion: "Verdadero", esCorrecta: true },
          { id: 10, textoOpcion: "Falso", esCorrecta: false }
        ]
      },
      {
        id: 4,
        textoPregunta: "¿Cuál de las siguientes es una característica de React?",
        tipoPregunta: "MULTIPLE",
        puntaje: 25,
        opciones: [
          { id: 11, textoOpcion: "Declarativo", esCorrecta: true },
          { id: 12, textoOpcion: "Imperativo", esCorrecta: false },
          { id: 13, textoOpcion: "Procedimental", esCorrecta: false },
          { id: 14, textoOpcion: "Funcional puro", esCorrecta: false }
        ]
      }
    ]
  }

  const handleRespuesta = (preguntaId: number, opcionId: number) => {
    setRespuestas(prev => ({ ...prev, [preguntaId]: opcionId }))
  }

  const handleSubmit = () => {
    // Calcular puntaje
    let puntajeTotal = 0
    let correctas = 0
    
    cuestionario.preguntas.forEach(pregunta => {
      const respuestaSeleccionada = respuestas[pregunta.id]
      const opcionCorrecta = pregunta.opciones.find(o => o.id === respuestaSeleccionada)
      
      if (opcionCorrecta?.esCorrecta) {
        puntajeTotal += pregunta.puntaje
        correctas++
      }
    })

    const porcentaje = (puntajeTotal / 100) * 100
    const aprobado = porcentaje >= cuestionario.puntajeMinimo

    setResultado({
      puntajeObtenido: puntajeTotal,
      porcentaje,
      correctas,
      total: cuestionario.preguntas.length,
      aprobado
    })
    setSubmitted(true)
  }

  const preguntasRespondidas = Object.keys(respuestas).length
  const progresoQuiz = (preguntasRespondidas / cuestionario.preguntas.length) * 100

  if (submitted && resultado) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar user={user} />
        
        <main className="mx-auto max-w-3xl px-4 py-8">
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto mb-4">
                {resultado.aprobado ? (
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
                    <Trophy className="h-10 w-10 text-success" />
                  </div>
                ) : (
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10">
                    <XCircle className="h-10 w-10 text-destructive" />
                  </div>
                )}
              </div>
              <CardTitle className="text-3xl">
                {resultado.aprobado ? '¡Felicitaciones!' : 'Intenta de nuevo'}
              </CardTitle>
              <CardDescription className="text-base">
                {resultado.aprobado 
                  ? 'Has aprobado el cuestionario' 
                  : 'No alcanzaste el puntaje mínimo'}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-border p-4">
                  <div className="text-3xl font-bold">{resultado.porcentaje}%</div>
                  <div className="text-sm text-muted-foreground">Puntaje</div>
                </div>
                <div className="rounded-lg border border-border p-4">
                  <div className="text-3xl font-bold">
                    {resultado.correctas}/{resultado.total}
                  </div>
                  <div className="text-sm text-muted-foreground">Correctas</div>
                </div>
                <div className="rounded-lg border border-border p-4">
                  <div className="text-3xl font-bold">{resultado.puntajeObtenido}</div>
                  <div className="text-sm text-muted-foreground">Puntos</div>
                </div>
              </div>

              <div className="space-y-2">
                {cuestionario.preguntas.map((pregunta, index) => {
                  const respuestaSeleccionada = respuestas[pregunta.id]
                  const opcionCorrecta = pregunta.opciones.find(o => o.id === respuestaSeleccionada)
                  const esCorrecta = opcionCorrecta?.esCorrecta

                  return (
                    <div key={pregunta.id} className="flex items-center justify-between rounded-lg border border-border p-3">
                      <span className="text-sm">Pregunta {index + 1}</span>
                      {esCorrecta ? (
                        <CheckCircle className="h-5 w-5 text-success" />
                      ) : (
                        <XCircle className="h-5 w-5 text-destructive" />
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="flex flex-col gap-3 pt-4">
                {resultado.aprobado ? (
                  <Link href={`/courses/${courseId}`}>
                    <Button size="lg" className="w-full">
                      Continuar al Curso
                    </Button>
                  </Link>
                ) : (
                  <Button size="lg" onClick={() => { setSubmitted(false); setRespuestas({}) }}>
                    Intentar de Nuevo
                  </Button>
                )}
                <Link href={`/courses/${courseId}/lessons/${lessonId}`}>
                  <Button variant="outline" className="w-full">
                    Revisar Lección
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar user={user} />
      
      <main className="mx-auto max-w-3xl px-4 py-8">
        <Link href={`/courses/${courseId}/lessons/${lessonId}`}>
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver a la Lección
          </Button>
        </Link>

        <Card className="mb-6">
          <CardHeader>
            <div className="mb-2 flex items-center justify-between">
              <Badge variant="outline">
                Intentos: {cuestionario.intentosRealizados}/{cuestionario.intentosPermitidos}
              </Badge>
              <Badge>Puntaje mínimo: {cuestionario.puntajeMinimo}%</Badge>
            </div>
            <CardTitle>{cuestionario.titulo}</CardTitle>
            <CardDescription>{cuestionario.descripcion}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Progreso del cuestionario</span>
                <span className="text-muted-foreground">
                  {preguntasRespondidas} de {cuestionario.preguntas.length}
                </span>
              </div>
              <Progress value={progresoQuiz} />
            </div>
          </CardContent>
        </Card>

        {preguntasRespondidas < cuestionario.preguntas.length && (
          <Alert className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Responde todas las preguntas antes de enviar el cuestionario
            </AlertDescription>
          </Alert>
        )}

        <div className="space-y-6">
          {cuestionario.preguntas.map((pregunta, index) => (
            <Card key={pregunta.id}>
              <CardHeader>
                <div className="mb-2 flex items-center justify-between">
                  <Badge variant="secondary">Pregunta {index + 1}</Badge>
                  <Badge variant="outline">{pregunta.puntaje} puntos</Badge>
                </div>
                <CardTitle className="text-lg">{pregunta.textoPregunta}</CardTitle>
              </CardHeader>
              <CardContent>
                <RadioGroup
                  value={respuestas[pregunta.id]?.toString()}
                  onValueChange={(value) => handleRespuesta(pregunta.id, Number(value))}
                >
                  {pregunta.opciones.map((opcion) => (
                    <div key={opcion.id} className="flex items-center space-x-2 rounded-lg border border-border p-3">
                      <RadioGroupItem value={opcion.id.toString()} id={`opcion-${opcion.id}`} />
                      <Label
                        htmlFor={`opcion-${opcion.id}`}
                        className="flex-1 cursor-pointer font-normal"
                      >
                        {opcion.textoOpcion}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-6">
          <CardContent className="flex items-center justify-between p-6">
            <div className="text-sm text-muted-foreground">
              {preguntasRespondidas} de {cuestionario.preguntas.length} preguntas respondidas
            </div>
            <Button
              size="lg"
              onClick={handleSubmit}
              disabled={preguntasRespondidas < cuestionario.preguntas.length}
            >
              Enviar Cuestionario
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
