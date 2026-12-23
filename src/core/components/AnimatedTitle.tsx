import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import useGsap, { type GsapScope } from 'src/hooks/useGsap.ts'

interface AnimatedTitleProps {
  children: string
  id?: string
}

const animateTitle = ({ scope }: GsapScope) => {
  const split = SplitText.create(scope, { type: 'words' })
  gsap.from(split.words, {
    y: 70,
    rotation: 7,
    opacity: 0,
    transformOrigin: '0% 100%',
    duration: 0.9,
    ease: 'back.out(1.7)',
    stagger: 0.09,
    scrollTrigger: { trigger: scope, start: 'top 86%', once: true },
    onComplete: () => split.revert()
  })
}

const Title = ({ children, id }: AnimatedTitleProps) => {
  const ref = useGsap<HTMLHeadingElement>(animateTitle)
  return <h2 ref={ref} id={id} className='text-section'>{children}</h2>
}

/** SplitText rewrites the heading's DOM, so React gets a new heading when the text changes. */
const AnimatedTitle = (props: AnimatedTitleProps) => <Title key={props.children} {...props} />

export default AnimatedTitle
